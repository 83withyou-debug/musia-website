import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { hasValue, site } from '../config/site';
import { commercialOptions, genreOptions, lengthOptions, lyricsOptions, moodOptions, purposeOptions } from '../data/orderOptions';
import { findProduct, products } from '../data/pricing';
import {
  clearDraft,
  emptyOrder,
  loadDraft,
  orderSteps,
  saveDraft,
  submitOrder,
  summarize,
  summaryText,
  takeOrderPrefill,
  validateField,
  validateStep,
  type OrderErrors,
  type OrderForm,
  type SubmitResult,
} from '../lib/order';
import { Link } from '../lib/router';
import { copyText, cx, formatPrice, useSeo, vatLabel } from '../lib/utils';
import { Arrow, Aurora, Button, DevNotice } from '../components/ui';

/* ───────── form primitives ───────── */
function Field({ label, required, error, hint, children, id }: { label: string; required?: boolean; error?: string; hint?: string; children: ReactNode; id: string }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[14.5px] font-medium text-violet">
        {label}
        {required && <span className="ml-1 text-pink-deep" aria-hidden="true">*</span>}
        {!required && <span className="ml-1.5 text-[12.5px] font-normal text-violet/40">선택</span>}
      </label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="mt-1.5 text-[13px] text-violet/45">{hint}</p>}
      {error && <p id={`${id}-err`} role="alert" className="mt-1.5 text-[13px] text-pink-deep">{error}</p>}
    </div>
  );
}

function ChoiceGroup({ legend, required, error, children }: { legend: string; required?: boolean; error?: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-3 text-[14.5px] font-medium text-violet">
        {legend}
        {required && <span className="ml-1 text-pink-deep" aria-hidden="true">*</span>}
      </legend>
      <div className="flex flex-wrap gap-2">{children}</div>
      {error && <p role="alert" className="mt-2 text-[13px] text-pink-deep">{error}</p>}
    </fieldset>
  );
}

function Chip({ checked, onChange, children, type = 'checkbox', name }: { checked: boolean; onChange: () => void; children: ReactNode; type?: 'checkbox' | 'radio'; name: string }) {
  return (
    <label
      className={cx(
        'inline-flex min-h-11 cursor-pointer items-center rounded-full border px-4 text-[14px] transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-lavender/40',
        checked ? 'border-violet bg-violet text-cream' : 'border-violet/15 bg-white text-violet/75 hover:border-violet/40',
      )}
    >
      <input type={type} name={name} className="sr-only" checked={checked} onChange={onChange} />
      {children}
    </label>
  );
}

/* ───────── page ───────── */
export default function Order() {
  useSeo('ORDER', 'MUSIA 맞춤 음악 제작 신청. 단계별 주문서로 이야기와 원하는 음악 스타일을 알려 주세요.');
  const uid = useId();
  const [form, setForm] = useState<OrderForm>(() => {
    const draft = loadDraft();
    const pre = takeOrderPrefill();
    const p = pre ? findProduct(pre) : undefined;
    return p ? { ...draft, productId: p.id, customerType: p.type, purpose: draft.customerType === p.type ? draft.purpose : '' } : draft;
  });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<OrderErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [copied, setCopied] = useState<'idle' | 'ok' | 'fail'>('idle');
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => saveDraft(form), [form]);

  const set = <K extends keyof OrderForm>(key: K, value: OrderForm[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const blur = (key: keyof OrderForm) => setErrors((e) => ({ ...e, [key]: validateField(key, form) }));
  const toggleIn = (key: 'genres' | 'moods', v: string) => set(key, form[key].includes(v) ? form[key].filter((x) => x !== v) : [...form[key], v]);

  const setCustomerType = (t: OrderForm['customerType']) => {
    setForm((f) => {
      const p = findProduct(f.productId);
      return { ...f, customerType: t, productId: p && p.type !== t ? '' : f.productId, purpose: f.customerType !== t ? '' : f.purpose };
    });
  };

  const scrollTop = () => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const next = () => {
    const e = validateStep(step, form);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"], fieldset [role="alert"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
      return;
    }
    setStep((s) => Math.min(s + 1, orderSteps.length - 1));
    scrollTop();
  };
  const prev = () => {
    setStep((s) => Math.max(0, s - 1));
    scrollTop();
  };

  const submit = async () => {
    // 전 단계 재검증
    for (let i = 0; i < orderSteps.length; i++) {
      const e = validateStep(i, form);
      if (Object.keys(e).length) {
        setErrors(e);
        setStep(i);
        scrollTop();
        return;
      }
    }
    setSubmitting(true);
    const r = await submitOrder(form);
    setSubmitting(false);
    setResult(r);
    if (r.status === 'success') clearDraft();
    scrollTop();
  };

  const product = findProduct(form.productId);
  const productList = useMemo(() => products.filter((p) => p.type === form.customerType), [form.customerType]);
  const today = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const ids = (k: string) => `${uid}-${k}`;
  const aria = (k: keyof OrderForm) => ({ id: ids(k), 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `${ids(k)}-err` : undefined });

  const doCopy = async () => setCopied((await copyText(summaryText(form))) ? 'ok' : 'fail');
  const reset = () => {
    clearDraft();
    setForm(emptyOrder);
    setStep(0);
    setResult(null);
    setErrors({});
    setCopied('idle');
  };

  return (
    <section className="relative overflow-hidden pb-24 pt-32 sm:pt-40">
      <Aurora />
      <div ref={topRef} className="container-page relative scroll-mt-28">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">ORDER</p>
          <h1 className="display mt-4 text-[clamp(2.4rem,5.5vw,4rem)]">음악 제작 신청</h1>
          <p className="mt-4 text-ink-soft">다섯 단계로 당신의 이야기를 들려주세요. 작성 중인 내용은 이 브라우저에 임시 저장됩니다.</p>

          {!site.integrations.orderApi && !result && (
            <div className="mt-6">
              <DevNotice>
                <strong className="font-medium">주문 접수 시스템 연동 전</strong> — 지금은 주문서 작성과 내용 확인까지 이용할 수 있으며, 제출해도 데이터가 저장·전송되지 않습니다. (연동: <code>src/lib/order.ts → submitOrder</code>)
              </DevNotice>
            </div>
          )}

          {/* RESULT */}
          {result ? (
            <ResultPanel result={result} form={form} copied={copied} onCopy={doCopy} onBack={() => setResult(null)} onReset={reset} />
          ) : (
            <>
              {/* Stepper */}
              <ol className="mt-10 grid grid-cols-5 gap-2" aria-label="주문 단계">
                {orderSteps.map((s, i) => (
                  <li key={s.title} aria-current={i === step ? 'step' : undefined}>
                    <div className={cx('h-1 rounded-full transition-colors duration-500', i <= step ? 'bg-gradient-to-r from-lavender to-pink-deep' : 'bg-violet/10')} />
                    <p className={cx('mt-2 hidden text-[12.5px] sm:block', i === step ? 'font-medium text-violet' : 'text-violet/40')}>
                      {i + 1}. {s.title}
                    </p>
                  </li>
                ))}
              </ol>

              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  if (step === orderSteps.length - 1) submit();
                  else next();
                }}
                className="glass mt-6 rounded-[2rem] p-6 shadow-[0_30px_80px_-50px_rgba(41,36,56,0.6)] sm:p-10"
              >
                <div key={step} className="animate-page">
                  <p className="text-[13px] text-lavender-deep">STEP {step + 1} / {orderSteps.length}</p>
                  <h2 className="display mt-1 text-[32px]">{orderSteps[step].caption}</h2>

                  <div className="mt-8 space-y-7">
                    {step === 0 && (
                      <>
                        <div className="grid gap-6 sm:grid-cols-2">
                          <Field label="고객 이름" required id={ids('name')} error={errors.name}>
                            <input className="field" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} onBlur={() => blur('name')} {...aria('name')} />
                          </Field>
                          <Field label="연락처" required id={ids('phone')} error={errors.phone}>
                            <input className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="010-1234-5678" value={form.phone} onChange={(e) => set('phone', e.target.value)} onBlur={() => blur('phone')} {...aria('phone')} />
                          </Field>
                        </div>
                        <Field label="이메일" required id={ids('email')} error={errors.email} hint="완성된 음원과 진행 안내를 받을 주소입니다.">
                          <input className="field" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={(e) => set('email', e.target.value)} onBlur={() => blur('email')} {...aria('email')} />
                        </Field>
                        <ChoiceGroup legend="개인 또는 기업" required>
                          <Chip type="radio" name="ctype" checked={form.customerType === 'personal'} onChange={() => setCustomerType('personal')}>개인 고객</Chip>
                          <Chip type="radio" name="ctype" checked={form.customerType === 'business'} onChange={() => setCustomerType('business')}>기업 · 브랜드</Chip>
                        </ChoiceGroup>
                      </>
                    )}

                    {step === 1 && (
                      <>
                        <fieldset>
                          <legend className="mb-3 text-[14.5px] font-medium">제작 상품 선택<span className="ml-1 text-pink-deep" aria-hidden="true">*</span></legend>
                          <div className="grid gap-3 sm:grid-cols-2">
                            {productList.map((p) => (
                              <label key={p.id} className={cx('flex cursor-pointer flex-col rounded-2xl border p-5 transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-lavender/40', form.productId === p.id ? 'border-violet bg-violet text-cream' : 'border-violet/15 bg-white hover:border-violet/40')}>
                                <input type="radio" name="product" className="sr-only" checked={form.productId === p.id} onChange={() => set('productId', p.id)} />
                                <span className="display text-[22px]">{p.name}</span>
                                <span className={cx('text-[13.5px]', form.productId === p.id ? 'text-cream/70' : 'text-ink-soft')}>{p.summary}</span>
                                <span className="mt-3 font-medium tabular-nums">
                                  {formatPrice(p.price)}
                                  {p.priceFrom && '부터'}
                                  {p.quoteOnly && <span className="ml-2 text-[12px] font-normal opacity-70">· 견적 상담</span>}
                                </span>
                              </label>
                            ))}
                          </div>
                          {errors.productId && <p role="alert" className="mt-2 text-[13px] text-pink-deep">{errors.productId}</p>}
                          <p className="mt-2 text-[12.5px] text-violet/45">{vatLabel()} · <Link to="price" className="underline underline-offset-4">상품 구성 자세히 보기</Link></p>
                        </fieldset>
                        <Field label="음악 제작 목적" required id={ids('purpose')} error={errors.purpose}>
                          <select className="field appearance-none" value={form.purpose} onChange={(e) => set('purpose', e.target.value)} onBlur={() => blur('purpose')} {...aria('purpose')}>
                            <option value="">선택해 주세요</option>
                            {purposeOptions[form.customerType].map((o) => <option key={o}>{o}</option>)}
                          </select>
                        </Field>
                        <ChoiceGroup legend="상업적 이용 목적 여부" required error={errors.commercial}>
                          {commercialOptions.map((o) => (
                            <Chip key={o.value} type="radio" name="commercial" checked={form.commercial === o.value} onChange={() => set('commercial', o.value)}>{o.label}</Chip>
                          ))}
                        </ChoiceGroup>
                      </>
                    )}

                    {step === 2 && (
                      <>
                        <ChoiceGroup legend="원하는 음악 장르 (복수 선택)" required error={errors.genres}>
                          {genreOptions.map((g) => <Chip key={g} name="genre" checked={form.genres.includes(g)} onChange={() => toggleIn('genres', g)}>{g}</Chip>)}
                        </ChoiceGroup>
                        <ChoiceGroup legend="원하는 분위기 (복수 선택)" required error={errors.moods}>
                          {moodOptions.map((m) => <Chip key={m} name="mood" checked={form.moods.includes(m)} onChange={() => toggleIn('moods', m)}>{m}</Chip>)}
                        </ChoiceGroup>
                        <div className="grid gap-6 sm:grid-cols-2">
                          <Field label="원하는 음악 길이" required id={ids('length')} error={errors.length}>
                            <select className="field appearance-none" value={form.length} onChange={(e) => set('length', e.target.value)} onBlur={() => blur('length')} {...aria('length')}>
                              <option value="">선택해 주세요</option>
                              {lengthOptions.map((o) => <option key={o}>{o}</option>)}
                            </select>
                          </Field>
                          <Field label="참고 음악" id={ids('reference')} hint="곡명·아티스트·링크 (MUSIA 샘플명도 좋아요)">
                            <input className="field" value={form.reference} onChange={(e) => set('reference', e.target.value)} id={ids('reference')} placeholder="예: 아이유 - 밤편지 같은 느낌" />
                          </Field>
                        </div>
                        <ChoiceGroup legend="가사 제작 여부" required error={errors.lyrics}>
                          {lyricsOptions.map((o) => <Chip key={o.value} type="radio" name="lyrics" checked={form.lyrics === o.value} onChange={() => set('lyrics', o.value)}>{o.label}</Chip>)}
                        </ChoiceGroup>
                      </>
                    )}

                    {step === 3 && (
                      <>
                        <Field label="음악에 포함할 스토리" required id={ids('story')} error={errors.story} hint={form.lyrics === 'own' ? '직접 작성한 가사도 이곳에 붙여 넣어 주세요.' : '누구에게, 어떤 순간을, 어떤 마음으로 전하고 싶은지 자유롭게 적어 주세요.'}>
                          <textarea className="field min-h-48 resize-y leading-relaxed" value={form.story} onChange={(e) => set('story', e.target.value)} onBlur={() => blur('story')} maxLength={3000} placeholder="예: 7년 전 대학 도서관에서 처음 만난 그녀에게, 다음 달 프러포즈할 때 들려주고 싶어요…" {...aria('story')} />
                          <p className="mt-1 text-right text-[12px] tabular-nums text-violet/40">{form.story.length} / 3000</p>
                        </Field>
                        <Field label="꼭 넣고 싶은 이름 또는 문구" id={ids('mustInclude')}>
                          <input className="field" id={ids('mustInclude')} value={form.mustInclude} onChange={(e) => set('mustInclude', e.target.value)} placeholder="예: 지윤아, 우리 함께 걷자" />
                        </Field>
                        <Field label="희망 납기일" required id={ids('dueDate')} error={errors.dueDate} hint="실제 일정은 주문 확인 후 확정되어 안내됩니다.">
                          <input className="field" type="date" min={today} value={form.dueDate} onChange={(e) => set('dueDate', e.target.value)} onBlur={() => blur('dueDate')} {...aria('dueDate')} />
                        </Field>
                        {site.integrations.fileUpload ? null : (
                          <DevNotice>참고 음원·사진 파일 첨부 기능은 파일 저장소 연동 후 추가됩니다. 지금은 링크로 남겨 주세요.</DevNotice>
                        )}
                      </>
                    )}

                    {step === 4 && (
                      <>
                        <div className="rounded-2xl border border-violet/10 bg-white">
                          <dl className="divide-y divide-violet/[0.07]">
                            {summarize(form).map((r) => (
                              <div key={r.label} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[150px_1fr]">
                                <dt className="text-[13.5px] text-violet/50">{r.label}</dt>
                                <dd className="whitespace-pre-wrap break-words text-[15px]">{r.value}</dd>
                              </div>
                            ))}
                          </dl>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-violet/10 px-5 py-3 text-[13px]">
                            {orderSteps.slice(0, 4).map((s, i) => (
                              <button key={s.title} type="button" className="text-lavender-deep underline-offset-4 hover:underline" onClick={() => { setStep(i); scrollTop(); }}>
                                {s.title} 수정
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="rounded-2xl bg-violet px-6 py-5 text-cream">
                          <div className="flex items-baseline justify-between gap-4">
                            <span className="text-[14px] text-cream/70">예상 금액</span>
                            <span className="text-[26px] font-medium tabular-nums">{product ? `${formatPrice(product.price)}${product.priceFrom ? '~' : ''}` : '-'}</span>
                          </div>
                          <p className="mt-1 text-right text-[12.5px] text-cream/55">{product?.quoteOnly ? '기업 상품은 상담 후 최종 견적이 확정됩니다.' : vatLabel()}</p>
                        </div>

                        {!site.integrations.payment && (
                          <DevNotice><strong className="font-medium">결제 연동 전</strong> — 온라인 결제는 PG(토스페이먼츠·포트원 등) 연동 후 이 단계에 추가됩니다.</DevNotice>
                        )}

                        <div>
                          <details className="rounded-2xl border border-violet/10 bg-white/70 px-5 py-4 text-[13.5px] text-ink-soft">
                            <summary className="cursor-pointer font-medium text-violet">개인정보 수집 및 이용 안내 (필수)</summary>
                            <ul className="mt-3 list-disc space-y-1 pl-5">
                              <li>수집 항목: 이름, 연락처, 이메일, 주문서에 작성한 내용</li>
                              <li>이용 목적: 음악 제작 상담, 주문 확인, 결과물 전달 및 고객 응대</li>
                              <li>보유 기간: 운영 정책 확정 후 고지 (관련 법령에 따른 보관 기간 준수)</li>
                              <li>동의를 거부할 수 있으며, 거부 시 주문 접수가 제한됩니다.</li>
                            </ul>
                            {site.showDevNotices && <p className="mt-3 text-[12px] text-lavender-deep">※ 운영자 확인 필요: 실제 개인정보 처리방침 확정 후 문구를 교체하세요.</p>}
                          </details>
                          <label className="mt-4 flex cursor-pointer items-start gap-3">
                            <input
                              type="checkbox"
                              className="mt-1 size-5 shrink-0 accent-[#292438]"
                              checked={form.privacyAgree}
                              onChange={(e) => set('privacyAgree', e.target.checked)}
                              aria-invalid={errors.privacyAgree ? true : undefined}
                              aria-describedby={errors.privacyAgree ? `${ids('privacy')}-err` : undefined}
                            />
                            <span className="text-[15px]">개인정보 수집 및 이용에 동의합니다. <span className="text-pink-deep">(필수)</span></span>
                          </label>
                          {errors.privacyAgree && <p id={`${ids('privacy')}-err`} role="alert" className="mt-1.5 text-[13px] text-pink-deep">{errors.privacyAgree}</p>}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="mt-10 flex items-center justify-between gap-3 border-t border-violet/10 pt-6">
                  {step > 0 ? (
                    <Button variant="ghost" onClick={prev}>
                      <Arrow className="rotate-180" /> 이전
                    </Button>
                  ) : (
                    <span />
                  )}
                  <Button type="submit" disabled={submitting} className="min-w-36">
                    {step === orderSteps.length - 1 ? (submitting ? '확인 중…' : '주문 신청하기') : '다음 단계'}
                    {!submitting && <Arrow />}
                  </Button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

function ResultPanel({ result, form, copied, onCopy, onBack, onReset }: { result: SubmitResult; form: OrderForm; copied: 'idle' | 'ok' | 'fail'; onCopy: () => void; onBack: () => void; onReset: () => void }) {
  const c = site.contact;
  const mailTo = hasValue(c.email) ? `mailto:${c.email}?subject=${encodeURIComponent(`[MUSIA 주문 신청] ${form.name}`)}&body=${encodeURIComponent(summaryText(form))}` : '';

  if (result.status === 'success') {
    return (
      <div role="status" className="glass mt-10 rounded-[2rem] p-8 text-center sm:p-12">
        <p className="display text-[40px]">주문이 접수되었습니다</p>
        <p className="mt-3 text-ink-soft">주문 번호 <strong className="text-violet">{result.orderId}</strong> · 입력하신 연락처로 안내드리겠습니다.</p>
        <Button className="mt-8" onClick={onReset}>새 주문 작성</Button>
      </div>
    );
  }

  return (
    <div role="status" className="glass mt-10 rounded-[2rem] p-7 sm:p-10">
      {result.status === 'not_connected' ? (
        <>
          <p className="eyebrow">NOT SUBMITTED YET</p>
          <h2 className="display mt-3 text-[34px]">주문서 작성이 끝났어요.<br />아직 접수되지는 않았습니다.</h2>
          <p className="mt-4 text-ink-soft">
            온라인 주문 접수 시스템이 아직 연결되지 않아, 작성하신 내용은 MUSIA에 전송되지 않았습니다. 아래 버튼으로 주문서를 복사해 {hasValue(c.email) || hasValue(c.kakaoChannelUrl) ? '이메일 또는 카카오톡으로 보내 주세요.' : hasValue(c.instagramUrl) ? `인스타그램 ${c.instagramHandle} DM으로 보내 주시면 확인 후 안내해 드릴게요.` : '보관해 두세요. 상담 채널이 열리면 바로 안내해 드리겠습니다.'}
          </p>
        </>
      ) : (
        <>
          <h2 className="display text-[32px]">전송하지 못했습니다</h2>
          <p className="mt-3 text-ink-soft">{result.message} 잠시 후 다시 시도하거나 주문서를 복사해 문의 채널로 보내 주세요.</p>
        </>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        <Button onClick={onCopy}>{copied === 'ok' ? '복사되었습니다 ✓' : '주문서 내용 복사'}</Button>
        {mailTo && (
          <a href={mailTo} className="inline-flex min-h-12 items-center rounded-full border border-violet/20 bg-white px-6 text-[15px] font-medium hover:border-violet/50">
            이메일로 보내기 ({c.email})
          </a>
        )}
        {hasValue(c.kakaoChannelUrl) && (
          <a href={c.kakaoChannelUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full bg-[#FEE500] px-6 text-[15px] font-medium text-[#191600]">
            카카오톡 상담
          </a>
        )}
        {hasValue(c.instagramUrl) && (
          <a href={c.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-violet/20 bg-white px-6 text-[15px] font-medium hover:border-violet/50">
            인스타그램 DM 보내기
          </a>
        )}
        <Button variant="ghost" onClick={onBack}>주문서로 돌아가기</Button>
      </div>
      {copied === 'fail' && <p role="alert" className="mt-3 text-[13px] text-pink-deep">이 환경에서는 자동 복사가 차단되었습니다. 아래 내용을 직접 선택해 복사해 주세요.</p>}

      <pre className="mt-6 max-h-72 overflow-auto whitespace-pre-wrap rounded-2xl border border-violet/10 bg-white p-5 text-[13px] leading-relaxed text-violet/80">{summaryText(form)}</pre>
      {result.status === 'not_connected' && (
        <div className="mt-6">
          <DevNotice>
            <strong className="font-medium">연동 필요</strong> — <code>site.integrations.orderApi</code>를 true로, <code>orderApiEndpoint</code>에 API 주소를 입력하면 이 화면 대신 실제 접수 완료 화면이 표시됩니다.
          </DevNotice>
        </div>
      )}
    </div>
  );
}
