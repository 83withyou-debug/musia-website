import { useState, type FormEvent, type ReactNode } from 'react';
import { hasValue, site } from '../config/site';
import { copyText, cx, useSeo } from '../lib/utils';
import { Arrow, Button, DevNotice, LinkButton, PageHero, Reveal } from '../components/ui';

function ChannelCard({ title, desc, href, actionLabel, external, icon, configKey }: { title: string; desc: string; href: string; actionLabel: string; external?: boolean; icon: ReactNode; configKey: string }) {
  const ready = hasValue(href);
  return (
    <div className="card flex h-full flex-col p-7">
      <div className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-lavender/40 to-pink/60 text-violet" aria-hidden="true">
        {icon}
      </div>
      <h3 className="mt-6 text-[19px] font-medium">{title}</h3>
      <p className="mt-2 flex-1 text-[14.5px] text-ink-soft">{desc}</p>
      {ready ? (
        <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="mt-6 inline-flex min-h-11 items-center gap-2 font-medium text-violet hover:text-lavender-deep">
          {actionLabel} <Arrow />
        </a>
      ) : (
        <div className="mt-6">
          <span className="inline-flex min-h-11 items-center rounded-full bg-violet/5 px-4 text-[14px] text-violet/45" aria-disabled="true">
            채널 준비 중
          </span>
          {site.showDevNotices && <p className="mt-2 text-[12px] text-lavender-deep">설정: site.ts → contact.{configKey}</p>}
        </div>
      )}
    </div>
  );
}

const ic = (d: string) => (
  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

export default function Contact() {
  useSeo('CONTACT', 'MUSIA 이메일 문의, 기업 제휴 문의, 인스타그램, 카카오톡 상담 안내.');
  const c = site.contact;
  const bizEmail = hasValue(c.businessEmail) ? c.businessEmail : c.email;
  const channelCount = [c.email, c.kakaoChannelUrl, c.instagramUrl].filter((v) => hasValue(v)).length;

  const [f, setF] = useState({ company: '', name: '', contact: '', message: '' });
  const [err, setErr] = useState<Record<string, string>>({});
  const [done, setDone] = useState<'' | 'composed' | 'copied' | 'copy-failed'>('');

  const text = () => `[MUSIA 기업 제휴 문의]\n회사/브랜드: ${f.company}\n담당자: ${f.name}\n연락처/이메일: ${f.contact}\n\n${f.message}`;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!f.company.trim()) er.company = '회사 또는 브랜드명을 입력해 주세요.';
    if (!f.name.trim()) er.name = '담당자 이름을 입력해 주세요.';
    if (f.contact.trim().length < 5) er.contact = '회신받을 연락처나 이메일을 입력해 주세요.';
    if (f.message.trim().length < 10) er.message = '문의 내용을 10자 이상 입력해 주세요.';
    setErr(er);
    if (Object.keys(er).length) return;
    if (hasValue(bizEmail)) {
      window.location.href = `mailto:${bizEmail}?subject=${encodeURIComponent(`[기업 제휴 문의] ${f.company}`)}&body=${encodeURIComponent(text())}`;
      setDone('composed');
    } else {
      setDone((await copyText(text())) ? 'copied' : 'copy-failed');
    }
  };

  const input = (key: keyof typeof f, label: string, props: Record<string, string> = {}) => (
    <div>
      <label htmlFor={`ct-${key}`} className="mb-2 block text-[14.5px] font-medium">
        {label}<span className="ml-1 text-pink-deep" aria-hidden="true">*</span>
      </label>
      <input id={`ct-${key}`} className="field" value={f[key]} onChange={(e) => setF({ ...f, [key]: e.target.value })} aria-invalid={err[key] ? true : undefined} aria-describedby={err[key] ? `ct-${key}-err` : undefined} {...props} />
      {err[key] && <p id={`ct-${key}-err`} role="alert" className="mt-1.5 text-[13px] text-pink-deep">{err[key]}</p>}
    </div>
  );

  return (
    <>
      <PageHero eyebrow="CONTACT" title={<>당신의 이야기를<br />들려주세요.</>} desc="음악 제작 상담, 기업 제휴, 견적 문의 모두 환영합니다." />

      <section className="pb-24">
        <div className={cx('container-page grid gap-5 sm:grid-cols-2', channelCount >= 3 && 'lg:grid-cols-4', channelCount === 2 && 'lg:grid-cols-3')}>
          {hasValue(c.email) && (
          <Reveal>
            <ChannelCard title="이메일 문의" desc="제작 상담과 일반 문의를 이메일로 받습니다." href={hasValue(c.email) ? `mailto:${c.email}` : ''} actionLabel={c.email || '메일 보내기'} configKey="email" icon={ic('M3 6.5 12 13l9-6.5M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z')} />
          </Reveal>
        )}
          {hasValue(c.kakaoChannelUrl) && (
          <Reveal delay={80}>
            <ChannelCard title="카카오톡 상담" desc="가볍게 묻고 빠르게 답을 받고 싶을 때." href={c.kakaoChannelUrl} actionLabel="카카오톡 채널 열기" external configKey="kakaoChannelUrl" icon={ic('M12 4C7 4 3 7.1 3 11c0 2.4 1.6 4.6 4 5.9L6.2 20l3.7-2.2c.7.1 1.4.2 2.1.2 5 0 9-3.1 9-7s-4-7-9-7Z')} />
          </Reveal>
        )}
          <Reveal delay={160}>
            <ChannelCard title="인스타그램" desc="DM으로 제작 상담과 문의를 받고, 새로운 음악 소식을 전합니다." href={c.instagramUrl} actionLabel={c.instagramHandle || '인스타그램 방문'} external configKey="instagramUrl" icon={ic('M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01')} />
          </Reveal>
          <Reveal delay={240}>
            <div className="flex h-full flex-col rounded-[var(--radius-card)] bg-violet p-7 text-cream">
              <div className="grid size-12 place-items-center rounded-2xl bg-cream/10" aria-hidden="true">{ic('M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm12-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z')}</div>
              <h3 className="mt-6 text-[19px] font-medium">온라인 주문</h3>
              <p className="mt-2 flex-1 text-[14.5px] text-cream/65">단계별 주문서로 바로 음악 제작을 신청하세요.</p>
              <LinkButton to="order" variant="light" className="mt-6">주문서 작성 <Arrow /></LinkButton>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream-2/60 py-24 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="eyebrow">PARTNERSHIP</p>
            <h2 className="display mt-4 text-[clamp(2rem,4vw,3rem)]">기업 제휴 · 견적 문의</h2>
            <p className="mt-5 text-ink-soft">브랜드송, 매장 음악, 광고·콘텐츠 음악 제작과 제휴를 제안해 주세요. 용도, 사용 매체, 일정, 예산을 함께 적어 주시면 더 정확한 견적을 드릴 수 있습니다.</p>
            {!site.integrations.contactForm && (
              <div className="mt-6">
                <DevNotice>
                  <strong className="font-medium">문의 폼 전송 연동 전</strong> — {hasValue(bizEmail) ? '보내기를 누르면 메일 앱에 내용이 채워진 채로 열립니다.' : '보내기를 누르면 내용이 복사되고, 인스타그램 DM으로 보내도록 안내합니다. 자동 전송되지는 않습니다.'}
                </DevNotice>
              </div>
            )}
          </Reveal>
          <Reveal delay={100}>
            <form noValidate onSubmit={onSubmit} className="card space-y-5 p-7 sm:p-9">
              <div className="grid gap-5 sm:grid-cols-2">
                {input('company', '회사 / 브랜드명', { autoComplete: 'organization' })}
                {input('name', '담당자 이름', { autoComplete: 'name' })}
              </div>
              {input('contact', '회신 받을 연락처 또는 이메일', { autoComplete: 'email' })}
              <div>
                <label htmlFor="ct-message" className="mb-2 block text-[14.5px] font-medium">문의 내용<span className="ml-1 text-pink-deep" aria-hidden="true">*</span></label>
                <textarea id="ct-message" className="field min-h-40 resize-y" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} aria-invalid={err.message ? true : undefined} aria-describedby={err.message ? 'ct-message-err' : undefined} placeholder="용도, 사용 매체, 희망 일정, 예산 범위 등" />
                {err.message && <p id="ct-message-err" role="alert" className="mt-1.5 text-[13px] text-pink-deep">{err.message}</p>}
              </div>
              <Button type="submit" className="w-full sm:w-auto">
                {hasValue(bizEmail) ? '메일로 문의 보내기' : hasValue(c.instagramUrl) ? '문의 내용 복사 후 DM 보내기' : '문의 내용 복사하기'} <Arrow />
              </Button>
              {done && (
                <p role="status" className={cx('text-[14px]', done === 'copy-failed' ? 'text-pink-deep' : 'text-lavender-deep')}>
                  {done === 'composed' && '메일 앱이 열리지 않았다면 위 주소로 직접 보내 주세요. (아직 전송된 것은 아닙니다)'}
                  {done === 'copied' && (hasValue(c.instagramUrl) ? <>문의 내용이 복사되었습니다. <a href={c.instagramUrl} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-4">인스타그램 {c.instagramHandle} DM</a>에 붙여 넣어 보내 주세요. (아직 전송되지 않았습니다)</> : '문의 내용이 복사되었습니다. (전송되지 않았습니다)')}
                  {done === 'copy-failed' && '이 환경에서는 복사가 차단되었습니다. 내용을 직접 보관해 주세요.'}
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
