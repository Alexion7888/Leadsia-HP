import { lazy } from 'react';
import { RouteObject } from 'react-router-dom';

const HomePage = lazy(() => import('../pages/home/page'));
const AboutPage = lazy(() => import('../pages/about/page'));
const AlicePage = lazy(() => import('../pages/alice/page'));
const AliceSignupPage = lazy(() => import('../pages/alice/signup/page'));
const SophiaPage = lazy(() => import('../pages/sophia/page'));
const SophiaSignupPage = lazy(() => import('../pages/sophia/signup/page'));
const LydiaPage = lazy(() => import('../pages/lydia/page'));
const LydiaPricingPage = lazy(() => import('../pages/lydia/pricing/page'));
const LydiaCasesPage = lazy(() => import('../pages/lydia/cases/page'));
const LydiaSignupPage = lazy(() => import('../pages/lydia/signup/page'));
const BlogPage = lazy(() => import('../pages/blog/page'));
const BlogDetailPage = lazy(() => import('../pages/blog/detail/page'));
const MypageLoginPage = lazy(() => import('../pages/mypage/login/page'));
const MypageHomePage = lazy(() => import('../pages/mypage/home/page'));
const MypageContractsPage = lazy(() => import('../pages/mypage/contracts/page'));
const MypageBillingPage = lazy(() => import('../pages/mypage/billing/page'));
const MypageSettingsPage = lazy(() => import('../pages/mypage/settings/page'));
const TermsPage = lazy(() => import('../pages/terms/page'));
const PrivacyPage = lazy(() => import('../pages/privacy/page'));
const CommercialLawPage = lazy(() => import('../pages/commercial-law/page'));
const ContactPage = lazy(() => import('../pages/contact/page'));
const NotFoundPage = lazy(() => import('../pages/NotFound'));

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/about',
    element: <AboutPage />,
  },
  {
    path: '/alice',
    element: <AlicePage />,
  },
  {
    path: '/alice/signup',
    element: <AliceSignupPage />,
  },
  {
    path: '/sophia',
    element: <SophiaPage />,
  },
  {
    path: '/sophia/signup',
    element: <SophiaSignupPage />,
  },
  {
    path: '/lydia',
    element: <LydiaPage />,
  },
  {
    path: '/lydia/pricing',
    element: <LydiaPricingPage />,
  },
  {
    path: '/lydia/cases',
    element: <LydiaCasesPage />,
  },
  {
    path: '/lydia/signup',
    element: <LydiaSignupPage />,
  },
  {
    path: '/blog',
    element: <BlogPage />,
  },
  {
    path: '/blog/:id',
    element: <BlogDetailPage />,
  },
  {
    path: '/mypage/login',
    element: <MypageLoginPage />,
  },
  {
    path: '/mypage/home',
    element: <MypageHomePage />,
  },
  {
    path: '/mypage/contracts',
    element: <MypageContractsPage />,
  },
  {
    path: '/mypage/billing',
    element: <MypageBillingPage />,
  },
  {
    path: '/mypage/settings',
    element: <MypageSettingsPage />,
  },
  {
    path: '/terms',
    element: <TermsPage />,
  },
  {
    path: '/privacy',
    element: <PrivacyPage />,
  },
  {
    path: '/commercial-law',
    element: <CommercialLawPage />,
  },
  {
    path: '/contact',
    element: <ContactPage />,
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];

export default routes;
