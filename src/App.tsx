import { useEffect, type ComponentType } from 'react';
import { Layout } from './components/layout/Layout';
import { LinkButton } from './components/ui';
import { useRoute, type RouteName } from './lib/router';
import { useSeo } from './lib/utils';
import About from './pages/About';
import Contact from './pages/Contact';
import Faq from './pages/Faq';
import Home from './pages/Home';
import Order from './pages/Order';
import Portfolio from './pages/Portfolio';
import Price from './pages/Price';
import { BusinessMusic, PersonalMusic } from './pages/Services';

const pages: Record<RouteName, ComponentType> = {
  home: Home,
  about: About,
  personal: PersonalMusic,
  business: BusinessMusic,
  portfolio: Portfolio,
  price: Price,
  order: Order,
  faq: Faq,
  contact: Contact,
};

function NotFound() {
  useSeo('페이지를 찾을 수 없습니다', '요청하신 페이지를 찾을 수 없습니다.');
  return (
    <section className="container-page flex min-h-[80vh] flex-col items-center justify-center pt-24 text-center">
      <p className="display text-[96px] italic text-lavender">404</p>
      <h1 className="mt-2 text-[22px] font-medium">찾으시는 페이지가 없어요</h1>
      <LinkButton to="home" className="mt-8">홈으로 가기</LinkButton>
    </section>
  );
}

export default function App() {
  const route = useRoute();
  const Page = route === 'not-found' ? NotFound : pages[route];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [route]);

  return (
    <Layout>
      <div key={route} className="animate-page">
        <Page />
      </div>
    </Layout>
  );
}
