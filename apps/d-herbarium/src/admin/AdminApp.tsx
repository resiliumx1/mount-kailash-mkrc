import { Routes, Route } from "react-router-dom";
import { AdminProvider } from "./store";
import AdminLayout from "./Layout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import OrderDetail from "./pages/OrderDetail";
import PrintDoc from "./pages/PrintDoc";
import Products from "./pages/Products";
import ProductEdit from "./pages/ProductEdit";
import Inventory from "./pages/Inventory";
import Discounts from "./pages/Discounts";
import Carts from "./pages/Carts";
import Wholesale from "./pages/Wholesale";
import Plans, { PlanDetail } from "./pages/Plans";
import Alerts from "./pages/Alerts";
import Reports from "./pages/Reports";
import Calendar from "./pages/Calendar";
import Consultations from "./pages/Consultations";
import Retreats from "./pages/Retreats";
import School from "./pages/School";
import Webinars from "./pages/Webinars";
import Customers, { CustomerRecord } from "./pages/Customers";
import Content from "./pages/Content";
import Media from "./pages/Media";
import Reviews from "./pages/Reviews";
import Settings from "./pages/Settings";
import Staff, { Activity } from "./pages/Staff";
import NotFound from "./pages/NotFound";

/** The staff admin. Lazy-loaded from App.tsx and rendered without the public header, footer or chat. */
export default function AdminApp() {
  return (
    <AdminProvider>
      <Routes>
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/orders/:number/invoice" element={<PrintDoc kind="invoice" />} />
        <Route path="/admin/orders/:number/packing-slip" element={<PrintDoc kind="slip" />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:number" element={<OrderDetail />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:slug" element={<ProductEdit />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="discounts" element={<Discounts />} />
          <Route path="abandoned-carts" element={<Carts />} />
          <Route path="wholesale" element={<Wholesale />} />
          <Route path="payment-plans" element={<Plans />} />
          <Route path="payment-plans/:id" element={<PlanDetail />} />
          <Route path="payment-alerts" element={<Alerts />} />
          <Route path="reports" element={<Reports />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="consultations" element={<Consultations />} />
          <Route path="retreats" element={<Retreats />} />
          <Route path="school" element={<School />} />
          <Route path="webinars" element={<Webinars />} />
          <Route path="customers" element={<Customers />} />
          <Route path="customers/:id" element={<CustomerRecord />} />
          <Route path="content" element={<Content />} />
          <Route path="media" element={<Media />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="settings" element={<Settings />} />
          <Route path="staff" element={<Staff />} />
          <Route path="activity" element={<Activity />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AdminProvider>
  );
}
