/** Staff admin, lazy-loaded from App.tsx so the public bundle does not carry it. */
import { Navigate, Route, Routes } from "react-router-dom";
import { AdminProvider } from "./store";
import AdminLayout from "./Layout";
import Dashboard from "./pages/Dashboard";
import { OrderDetail, OrderPrint, Orders } from "./pages/Orders";
import { ProductEdit, Products } from "./pages/Products";
import Inventory from "./pages/Inventory";
import { Carts, Discounts, Wholesale } from "./pages/Commerce";
import { Alerts, Plans, Reports } from "./pages/Finance";
import { Calendar, Consultations, Retreats, School, Webinars } from "./pages/Bookings";
import { CustomerRecord, Customers } from "./pages/Customers";
import { Content, Media, Reviews, Settings } from "./pages/Website";
import { Activity, Login, Staff } from "./pages/Admin";
import { Page, Button } from "./ui";

function Missing() {
  return <Page title="Page not found" sub="This staff page does not exist. Use the menu or the search box."><div><Button v="primary" to="/admin">Back to Today</Button></div></Page>;
}

export default function AdminApp() {
  return (
    <AdminProvider>
      <Routes>
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin/orders/:number/print/:kind" element={<OrderPrint />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:number" element={<OrderDetail />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:slug" element={<ProductEdit />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="discounts" element={<Discounts />} />
          <Route path="coupons" element={<Navigate to="/admin/discounts" replace />} />
          <Route path="abandoned-carts" element={<Carts />} />
          <Route path="wholesale" element={<Wholesale />} />
          <Route path="wholesale-leads" element={<Navigate to="/admin/wholesale" replace />} />
          <Route path="payment-plans" element={<Plans />} />
          <Route path="payment-alerts" element={<Alerts />} />
          <Route path="reports" element={<Reports />} />
          <Route path="analytics" element={<Navigate to="/admin/reports" replace />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="consultations" element={<Consultations />} />
          <Route path="retreats" element={<Retreats />} />
          <Route path="retreat-dates" element={<Navigate to="/admin/retreats?tab=dates" replace />} />
          <Route path="school" element={<School />} />
          <Route path="webinars" element={<Webinars />} />
          <Route path="customers" element={<Customers />} />
          <Route path="customers/:id" element={<CustomerRecord />} />
          <Route path="content" element={<Content />} />
          <Route path="media" element={<Media />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="settings" element={<Settings />} />
          <Route path="shipping" element={<Navigate to="/admin/settings" replace />} />
          <Route path="staff" element={<Staff />} />
          <Route path="activity" element={<Activity />} />
          <Route path="*" element={<Missing />} />
        </Route>
      </Routes>
    </AdminProvider>
  );
}
