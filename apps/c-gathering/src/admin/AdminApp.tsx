/** Staff admin, lazy-loaded so the public bundle does not grow. Preview only: no Supabase calls. */
import { Link, Route, Routes } from "react-router-dom";
import "./admin.css";
import { AdminProvider } from "./store";
import AdminLayout from "./Layout";
import Dashboard, { Login } from "./pages/Dashboard";
import Orders, { OrderDetail, PrintDoc } from "./pages/Orders";
import Products, { Inventory, ProductEdit } from "./pages/Products";
import { AbandonedCarts, Discounts, Wholesale } from "./pages/Commerce";
import { PaymentAlerts, PaymentPlans, Reports } from "./pages/Finance";
import { CalendarPage, Consultations, Retreats, School, Webinars } from "./pages/Bookings";
import Customers, { CustomerRecord } from "./pages/Customers";
import { Content, Media, Reviews, SettingsPage } from "./pages/Website";
import { Activity, Staff } from "./pages/Admin";
import { PageHead, btn } from "./ui";

function Missing() {
  return (
    <>
      <PageHead title="Page not found" lede="This admin page does not exist." />
      <Link to="/admin" className={btn("primary")}>Back to Today</Link>
    </>
  );
}

export default function AdminApp() {
  return (
    <AdminProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route path="orders/:number/print/:doc" element={<PrintDoc />} />
        <Route element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:number" element={<OrderDetail />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:slug" element={<ProductEdit />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="discounts" element={<Discounts />} />
          <Route path="abandoned-carts" element={<AbandonedCarts />} />
          <Route path="wholesale" element={<Wholesale />} />
          <Route path="payment-plans" element={<PaymentPlans />} />
          <Route path="payment-alerts" element={<PaymentAlerts />} />
          <Route path="reports" element={<Reports />} />
          <Route path="calendar" element={<CalendarPage />} />
          <Route path="consultations" element={<Consultations />} />
          <Route path="retreats" element={<Retreats />} />
          <Route path="school" element={<School />} />
          <Route path="webinars" element={<Webinars />} />
          <Route path="customers" element={<Customers />} />
          <Route path="customers/:id" element={<CustomerRecord />} />
          <Route path="content" element={<Content />} />
          <Route path="media" element={<Media />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="staff" element={<Staff />} />
          <Route path="activity" element={<Activity />} />
          <Route path="*" element={<Missing />} />
        </Route>
      </Routes>
    </AdminProvider>
  );
}
