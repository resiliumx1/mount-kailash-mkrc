import { lazy, Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import { ChatEntry, CompareBar, Footer } from "./components/Chrome";
import { CompareProvider, useCompare } from "./lib/compare";
import { ToastProvider } from "./lib/toast";
import { StoreProvider } from "@shared/lib/store";
import Home from "./pages/Home";

const Story = lazy(() => import("./pages/Story"));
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
const SchoolAscent = lazy(() => import("./pages/SchoolAscent"));
const SchoolProspectus = lazy(() => import("./pages/SchoolProspectus"));
const Learn = lazy(() => import("./pages/Learn"));
const LearnArticle = lazy(() => import("./pages/LearnArticle"));
const Gate = lazy(() => import("./pages/Gate"));
const Goddess = lazy(() => import("./pages/Goddess"));
const Account = lazy(() => import("./pages/Account"));
const AccountOrders = lazy(() => import("./pages/AccountOrders"));
const AccountOrder = lazy(() => import("./pages/AccountOrder"));
const Login = lazy(() => import("./pages/Login"));
const Legal = lazy(() => import("./pages/Legal"));
const Pay = lazy(() => import("./pages/Pay"));
const NotFound = lazy(() => import("./pages/NotFound"));
/** Staff admin: its own layout (no public header, footer or chat) and its own lazy chunk. */
const AdminApp = lazy(() => import("./admin/AdminApp"));

/** Pages whose first section is a full-bleed photo that runs under the header. */
const HERO = [/^\/$/, /^\/retreats$/, /^\/story$/, /^\/school\/herbal-physician$/, /^\/wholesale$/, /^\/webinars$/, /^\/the-answer$/];
/** Pages that stand alone, without the site footer. */
const BARE = [/^\/goddess$/];

function Loading() {
  return <div className="grid min-h-[70vh] place-items-center" aria-busy="true"><span className="h-10 w-10 rounded-full border-2 border-line2 border-t-ember spin" /><span className="sr-only">Loading</span></div>;
}

function Shell() {
  const { pathname, hash } = useLocation();
  const { ids, dismissed } = useCompare();
  // Scroll to top on a new page, unless the link points at a section (e.g. /terms-and-conditions#shipping).
  useEffect(() => { if (!hash) window.scrollTo(0, 0); }, [pathname, hash]);
  const hero = HERO.some((r) => r.test(pathname));
  const bare = BARE.some((r) => r.test(pathname));
  const trayUp = ids.length > 0 && !dismissed && !["/compare", "/cart", "/checkout"].includes(pathname);
  return (
    <>
      <Header overHero={hero} />
      <main id="main" className={hero || bare ? "" : "pt-[76px] lg:pt-[96px]"}>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/story" element={<Story />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/:slug" element={<Product />} />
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
            <Route path="/school/herbal-physician" element={<SchoolAscent />} />
            <Route path="/school/variant-b" element={<SchoolProspectus />} />
            <Route path="/learn" element={<Learn />} />
            <Route path="/learn/:slug" element={<LearnArticle />} />
            <Route path="/gate" element={<Gate />} />
            <Route path="/goddess" element={<Goddess />} />
            <Route path="/account" element={<Account />} />
            <Route path="/account/orders" element={<AccountOrders />} />
            <Route path="/account/orders/:orderNumber" element={<AccountOrder />} />
            <Route path="/login" element={<Login />} />
            <Route path="/privacy-policy" element={<Legal kind="privacy" />} />
            <Route path="/terms-and-conditions" element={<Legal kind="terms" />} />
            <Route path="/privacy" element={<Legal kind="privacy" />} />
            <Route path="/terms" element={<Legal kind="terms" />} />
            <Route path="/pay/:planId" element={<Pay />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!bare && <Footer />}
      <CompareBar />
      {/* One floating element only (review S8): no cookie banner, since previews set no tracking cookies. */}
      <ChatEntry raised={trayUp} />
    </>
  );
}

export default function App() {
  const { pathname } = useLocation();
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return <Suspense fallback={<div className="min-h-screen bg-night" aria-busy="true" />}><AdminApp /></Suspense>;
  }
  return (
    <StoreProvider>
      <ToastProvider>
        <CompareProvider>
          <Shell />
        </CompareProvider>
      </ToastProvider>
    </StoreProvider>
  );
}
