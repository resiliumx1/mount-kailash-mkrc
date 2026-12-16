import { lazy, Suspense, useEffect, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { Routes, Route, useLocation, Navigate, useParams } from "react-router-dom";
import { Header } from "./components/Header";
import { Footer, ChatFab, ToastHost, CompareTray } from "./components/Chrome";
import { UIProvider } from "./lib/ui";
import { StoreProvider } from "@shared/lib/store";
import Home from "./pages/Home";

const Shop = lazy(() => import("./pages/Shop"));
const Product = lazy(() => import("./pages/Product"));
const Cart = lazy(() => import("./pages/Cart"));
const Checkout = lazy(() => import("./pages/Checkout"));
const OrderConfirmation = lazy(() => import("./pages/OrderConfirmation"));
const Compare = lazy(() => import("./pages/Compare"));
const Wholesale = lazy(() => import("./pages/Wholesale"));
const Retreats = lazy(() => import("./pages/Retreats"));
const RetreatBook = lazy(() => import("./pages/RetreatBook"));
const TheAnswer = lazy(() => import("./pages/TheAnswer"));
const Webinars = lazy(() => import("./pages/Webinars"));
const Consultations = lazy(() => import("./pages/Consultations"));
const ConsultManage = lazy(() => import("./pages/ConsultManage"));
const School = lazy(() => import("./pages/School"));
const SchoolCatalogue = lazy(() => import("./pages/SchoolCatalogue"));
const SchoolAscent = lazy(() => import("./pages/SchoolAscent"));
const Learn = lazy(() => import("./pages/Learn"));
const LearnArticle = lazy(() => import("./pages/LearnArticle"));
const Goddess = lazy(() => import("./pages/Goddess"));
const Account = lazy(() => import("./pages/Account"));
const AccountOrders = lazy(() => import("./pages/AccountOrders"));
const AccountOrder = lazy(() => import("./pages/AccountOrder"));
const Login = lazy(() => import("./pages/Login"));
const Legal = lazy(() => import("./pages/Legal"));
const Pay = lazy(() => import("./pages/Pay"));
const NotFound = lazy(() => import("./pages/NotFound"));
// Staff portal: its own chunk, its own layout (no public header, footer, chat or compare tray).
const AdminApp = lazy(() => import("./admin/AdminApp"));

function ScrollTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!hash) return;
    let n = 0;
    const t = window.setInterval(() => {
      const el = document.getElementById(hash.slice(1));
      if (el || ++n > 20) { window.clearInterval(t); el?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
    }, 100);
    return () => window.clearInterval(t);
  }, [pathname, hash]);
  return null;
}

function Loading() {
  return <div className="flex min-h-[60vh] items-center justify-center" aria-busy="true"><span className="h-10 w-10 animate-spin rounded-full border-2 border-deep/15 border-t-deep" /><span className="sr-only">Loading</span></div>;
}

function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-paper font-sans text-deep">
      <Header />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <Footer />
      <CompareTray />
      <ToastHost />
      <ChatFab />
    </div>
  );
}

const REDIRECT: Record<string, string> = { "blood-detox": "herbal-detox", dewormer: "gut-balance", "fey-duvan-syrup": "anamu-syrup", fertility: "feminine-balance", "virility-herbal-virility-supplement": "male-balance", virility: "male-balance" };
function ProductRoute() {
  const { slug = "" } = useParams();
  if (REDIRECT[slug]) return <Navigate to={`/shop/${REDIRECT[slug]}`} replace />;
  return <Product />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/admin/*" element={<Suspense fallback={<Loading />}><AdminApp /></Suspense>} />
      <Route path="*" element={<PublicApp />} />
    </Routes>
  );
}

/** The public site. The shop store (and its live catalogue refresh) only runs here, never in the admin. */
function PublicApp() {
  return (
    <StoreProvider>
    <MotionConfig reducedMotion="user">
    <UIProvider>
      <ScrollTop />
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="/gate" element={<Navigate to="/" replace />} />
          <Route path="/goddess" element={<Goddess />} />
          <Route path="*" element={
            <Shell>
              <Suspense fallback={<Loading />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/shop/:slug" element={<ProductRoute />} />
                  <Route path="/product/:slug" element={<ProductRoute />} />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/order-confirmation/:orderNumber" element={<OrderConfirmation />} />
                  <Route path="/compare" element={<Compare />} />
                  <Route path="/wholesale" element={<Wholesale />} />
                  <Route path="/retreats" element={<Retreats />} />
                  <Route path="/retreats/book/:slug" element={<RetreatBook />} />
                  <Route path="/the-answer" element={<TheAnswer />} />
                  <Route path="/webinars" element={<Webinars />} />
                  <Route path="/consultations" element={<Consultations />} />
                  <Route path="/consultations/manage/:token" element={<ConsultManage />} />
                  <Route path="/school" element={<School />} />
                  <Route path="/school/herbal-physician" element={<SchoolCatalogue />} />
                  <Route path="/school/variant-b" element={<SchoolAscent />} />
                  <Route path="/learn" element={<Learn />} />
                  <Route path="/learn/:slug" element={<LearnArticle />} />
                  <Route path="/account" element={<Account />} />
                  <Route path="/account/orders" element={<AccountOrders />} />
                  <Route path="/account/orders/:orderNumber" element={<AccountOrder />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/privacy-policy" element={<Legal kind="privacy" />} />
                  <Route path="/terms-and-conditions" element={<Legal kind="terms" />} />
                  <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
                  <Route path="/terms" element={<Navigate to="/terms-and-conditions" replace />} />
                  <Route path="/pay/:planId" element={<Pay />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </Shell>
          } />
        </Routes>
      </Suspense>
    </UIProvider>
    </MotionConfig>
    </StoreProvider>
  );
}
