import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Shell } from "@/components/Shell";
import { UIProvider } from "@/lib/ui-state";
import { StoreProvider } from "@shared/lib/store";
import Home from "@/pages/Home";

const Shop = lazy(() => import("@/pages/Shop"));
const Product = lazy(() => import("@/pages/Product"));
const Cart = lazy(() => import("@/pages/Cart"));
const Checkout = lazy(() => import("@/pages/Checkout"));
const OrderConfirmation = lazy(() => import("@/pages/OrderConfirmation"));
const Compare = lazy(() => import("@/pages/Compare"));
const Wholesale = lazy(() => import("@/pages/Wholesale"));
const Retreats = lazy(() => import("@/pages/Retreats"));
const RetreatBook = lazy(() => import("@/pages/RetreatBook"));
const TheAnswer = lazy(() => import("@/pages/TheAnswer"));
const Webinars = lazy(() => import("@/pages/Webinars"));
const Consultations = lazy(() => import("@/pages/Consultations"));
const ConsultManage = lazy(() => import("@/pages/ConsultManage"));
const School = lazy(() => import("@/pages/School"));
const SchoolNotebook = lazy(() => import("@/pages/SchoolNotebook"));
const SchoolProspectus = lazy(() => import("@/pages/SchoolProspectus"));
const Learn = lazy(() => import("@/pages/Learn"));
const LearnArticle = lazy(() => import("@/pages/LearnArticle"));
const Gate = lazy(() => import("@/pages/Gate"));
const Goddess = lazy(() => import("@/pages/Goddess"));
const Account = lazy(() => import("@/pages/Account"));
const AccountOrders = lazy(() => import("@/pages/AccountOrders"));
const AccountOrder = lazy(() => import("@/pages/AccountOrder"));
const Login = lazy(() => import("@/pages/Login"));
const Legal = lazy(() => import("@/pages/Legal"));
const Pay = lazy(() => import("@/pages/Pay"));
const NotFound = lazy(() => import("@/pages/NotFound"));
/** Staff admin: its own chunk and layout, never inside the public Shell. */
const AdminApp = lazy(() => import("@/admin/AdminApp"));

function Loading() {
  return (
    <div className="grid min-h-[70vh] place-items-center" role="status" aria-live="polite">
      <span className="font-mono text-[13px] text-ink-soft">Loading…</span>
    </div>
  );
}

export default function App() {
  const { pathname } = useLocation();
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return <Suspense fallback={<Loading />}><AdminApp /></Suspense>;
  }
  return (
    <StoreProvider>
    <UIProvider>
      <Shell>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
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
            <Route path="/school/herbal-physician" element={<SchoolNotebook />} />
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
            <Route path="/pay/:planId" element={<Pay />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Shell>
    </UIProvider>
    </StoreProvider>
  );
}
