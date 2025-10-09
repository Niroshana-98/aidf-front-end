import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "react-hot-toast";

import RootLayout from "./layouts/root-layout.page.jsx";
import HomePage from "./pages/home.page.jsx";
import HotelDetailsPage from "./pages/hotel-details.page.jsx";
import HotelsPage from "./pages/hotels.page.jsx";
import NotFoundPage from "./pages/not-found.page.jsx";
import SignInPage from "./pages/sign-in.page.jsx";
import SignUpPage from "./pages/sign-up.page.jsx";

import { Provider } from "react-redux";
import { BrowserRouter, Route, Routes } from "react-router";
import { store } from "./lib/store";
import AdminProtectLayout from "./layouts/admin-protect.layout.jsx";
import CreateHotelPage from "./pages/admin/create-hotel.page.jsx";
import AdminDashboard from "./pages/admin/dashboard.page.jsx";
import AdminProfile from "./pages/admin/profile.page.jsx";
import GuestProfile from "./pages/guest/profile.page.jsx";
import ProfilePage from "./pages/profile.page.jsx";
import HotelEditForm from "./components/HotelEditForm";
import BookingPage from './pages/booking.page';
import PaymentPage from './pages/payment.page';
import CompletePage from './pages/complete.page';
import AdminUsers from "./pages/AdminUsersPage";

import { ClerkProvider } from "@clerk/clerk-react";

import "./index.css";
import ProtectLayout from "./layouts/protect.layout.jsx";

const clerkPublishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
if (!clerkPublishableKey) {
  throw new Error("Missing Clerk publishable key");
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ClerkProvider publishableKey={clerkPublishableKey}>
      <Provider store={store}>
        <BrowserRouter>
          <Toaster position="top-center" reverseOrder={false} />
          <Routes>
            <Route path="/" element={<RootLayout />}>
              {/* Public Routes */}
              <Route index element={<HomePage />} />
              <Route path="/sign-in" element={<SignInPage />} />
              <Route path="/sign-up" element={<SignUpPage />} />
              <Route path="/hotels" element={<HotelsPage />} />
              
              {/* Protected Routes - Requires Authentication */}
              <Route element={<ProtectLayout />}>
                <Route path="/hotels/:_id" element={<HotelDetailsPage />} />
                <Route path="/hotels/:_id/book" element={<BookingPage />} />
                <Route path="/booking/payment" element={<PaymentPage />} />
                <Route path="/booking/complete" element={<CompletePage />} />
                
                {/* Profile Routes - Role-based redirect */}
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/guest/profile" element={<GuestProfile />} />
                
                {/* Admin Only Routes */}
                <Route element={<AdminProtectLayout />}>
                  <Route path="/admin/dashboard" element={<AdminDashboard />} />
                  <Route path="/admin/profile" element={<AdminProfile />} />
                  <Route path="/admin/create-hotel" element={<CreateHotelPage />} />
                  <Route path="/admin/edit-hotel/:_id" element={<HotelEditForm />} />
                  <Route path="/admin/users" element={<AdminUsers />} />
                </Route>
              </Route>
            </Route>
            
            {/* 404 Not Found */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </Provider>
    </ClerkProvider>
  </StrictMode>
);