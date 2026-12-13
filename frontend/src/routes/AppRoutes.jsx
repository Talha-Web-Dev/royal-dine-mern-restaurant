import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Layouts
import MainLayout from "../layouts/MainLayout";
import AdminLayout from "../components/admin/AdminLayout";

// Public Pages
import Home from "../pages/Home";
import Menu from "../pages/Menu";
import About from "../pages/About";
import Reservation from "../pages/Reservation";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import OrderConfirmation from "../pages/OrderConfirmation";
import NotFound from "../pages/NotFound";
import FAQ from "../pages/FAQ";

// Admin Pages
import AdminFoods from "../pages/admin/AdminFoods";
import AdminOrders from "../pages/admin/AdminOrders";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminLogin from "../pages/admin/AdminLogin";
import AdminContactMessages from "../pages/admin/AdminContactMessages";

// Customer Pages
import CustomerLogin from "../pages/CustomerLogin";
import CustomerRegister from "../pages/CustomerRegister";
import CustomerProfile from "../pages/CustomerProfile";

// Protected Routes
import ProtectedRoute from "../components/ProtectedRoute";
import ProtectedCustomerRoute from "../components/ProtectedCustomerRoute";

import CustomerOrders from "../pages/CustomerOrders";

import CustomerOrderDetails from "../pages/CustomerOrderDetails";

import CustomerReservations from "../pages/CustomerReservations";

import AdminReservations from "../pages/admin/AdminReservations";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Main Website Layout */}
      <Route element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="menu" element={<Menu />} />
        <Route path="about" element={<About />} />
        <Route path="reservation" element={<Reservation />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="order-confirmation" element={<OrderConfirmation />} />
      </Route>

      {/* Customer Authentication */}
      <Route path="/customer/login" element={<CustomerLogin />} />

      <Route path="/customer/register" element={<CustomerRegister />} />

      {/* Protected Customer Pages */}
      <Route element={<ProtectedCustomerRoute />}>
        <Route path="/customer/profile" element={<CustomerProfile />} />

        <Route path="/customer/orders" element={<CustomerOrders />} />

        <Route path="/customer/orders/:id" element={<CustomerOrderDetails />} />

        <Route element={<ProtectedCustomerRoute />}>
          <Route path="/customer/profile" element={<CustomerProfile />} />

          <Route path="/customer/orders" element={<CustomerOrders />} />

          <Route
            path="/customer/orders/:id"
            element={<CustomerOrderDetails />}
          />

          <Route
            path="/customer/reservations"
            element={<CustomerReservations />}
          />
        </Route>
      </Route>

      {/* Admin Login */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Admin Dashboard */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<AdminDashboard />} />

          <Route path="orders" element={<AdminOrders />} />

          <Route path="reservations" element={<AdminReservations />} />
          <Route path="foods" element={<AdminFoods />} />
          <Route path="contact-messages" element={<AdminContactMessages />} />
        </Route>
      </Route>

      {/* 404 Page */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
