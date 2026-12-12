import { faqs } from '../data/content';
import { useSeo } from '../lib/utils';
import { AccordionItem, Arrow, DevNotice, LinkButton, PageHero, Reveal } from '../components/ui';

export default function Faq() {
  useSeo('FAQ', 'MUSIA 음악 제작 기간, 장르, 가사, 수정, 파일 형식, 상업적 이용, 환불 등 자주 묻는 질문.');
  const pending = faqs.filter((f) => f.needsReview).length;
  return (
    <>
      <PageHero eyebrow="FAQ" title="자주 묻는 질문" desc="궁금한 점이 해결되지 않았다면 언제든 문의해 주세요." />
      <section className="pb-24 sm:pb-32">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="text-ink-soft">원하는 답을 찾지 못하셨나요?</p>
              <LinkButton to="contact" variant="secondary" className="mt-4">
                1:1 문의하기 <Arrow />
              </LinkButton>
              {pending > 0 && (
                <div className="mt-6">
                  <DevNotice>
                    <strong className="font-medium">운영자 확인 필요 {pending}건</strong> — 계약 조건·라이선스 확정 전 초안입니다. <code>src/data/content.ts</code>의 faqs에서 답변을 확정하고 needsReview를 false로 바꾸세요.
                  </DevNotice>
                </div>
              )}
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="border-t border-violet/10">
              {faqs.map((f) => (
                <AccordionItem key={f.q} title={f.q} badge={f.needsReview ? <DevNotice inline>운영자 확정 필요</DevNotice> : undefined}>
                  <p className="whitespace-pre-line">{f.a}</p>
                </AccordionItem>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
