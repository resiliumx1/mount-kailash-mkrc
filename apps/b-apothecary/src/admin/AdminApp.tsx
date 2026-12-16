/** Staff portal (preview). Lazy-loaded from App.tsx so the public shop bundle does not carry it. */
import { MotionConfig } from "framer-motion";
import { Route, Routes } from "react-router-dom";
import { AdminStore } from "./store";
import { AdminLayout } from "./Layout";
import Dashboard from "./pages/Dashboard";
import { OrdersPage, OrderDetail, PrintDoc } from "./pages/Orders";
import { ProductsPage, ProductEdit, InventoryPage } from "./pages/Products";
import { DiscountsPage, CartsPage, WholesalePage } from "./pages/Commerce";
import { PlansPage, AlertsPage, ReportsPage } from "./pages/Finance";
import { CalendarPage, ConsultationsPage, RetreatsPage } from "./pages/Bookings";
import { SchoolPage, WebinarsPage } from "./pages/Education";
import { CustomersPage, CustomerRecord } from "./pages/Customers";
import { ContentPage, MediaPage, ReviewsPage, SettingsPage } from "./pages/Website";
import { StaffPage, ActivityPage, LoginPage, AdminNotFound } from "./pages/Admin";

export default function AdminApp() {
  return (
    <MotionConfig reducedMotion="user">
      <AdminStore>
        <Routes>
          <Route path="login" element={<LoginPage />} />
          <Route path="orders/:number/invoice" element={<PrintDoc kind="invoice" />} />
          <Route path="orders/:number/packing-slip" element={<PrintDoc kind="slip" />} />
          <Route element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="orders/:number" element={<OrderDetail />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="products/:slug" element={<ProductEdit />} />
            <Route path="inventory" element={<InventoryPage />} />
            <Route path="discounts" element={<DiscountsPage />} />
            <Route path="abandoned-carts" element={<CartsPage />} />
            <Route path="wholesale" element={<WholesalePage />} />
            <Route path="payment-plans" element={<PlansPage />} />
            <Route path="payment-alerts" element={<AlertsPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="calendar" element={<CalendarPage />} />
            <Route path="consultations" element={<ConsultationsPage />} />
            <Route path="retreats" element={<RetreatsPage />} />
            <Route path="school" element={<SchoolPage />} />
            <Route path="webinars" element={<WebinarsPage />} />
            <Route path="customers" element={<CustomersPage />} />
            <Route path="customers/:id" element={<CustomerRecord />} />
            <Route path="content" element={<ContentPage />} />
            <Route path="media" element={<MediaPage />} />
            <Route path="reviews" element={<ReviewsPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="staff" element={<StaffPage />} />
            <Route path="activity" element={<ActivityPage />} />
            <Route path="*" element={<AdminNotFound />} />
          </Route>
        </Routes>
      </AdminStore>
    </MotionConfig>
  );
}
