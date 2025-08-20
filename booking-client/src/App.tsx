import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import VerifyCode from "./pages/VerifyCode";
import Dashboard from "./pages/Dashboard";
import BookingForm from "./pages/BookingForm";
import BookingDetails from "./pages/BookingDetails";
import CaptainSchedule from "./pages/CaptainSchedule";
import MainLayout from "./layouts/MainLayout";
import NotificationsPage from "./pages/NotificationsPage";
import UserProfile from "./pages/UserProfile";
import BookingsPage from "./pages/BookingsPage";
import HomePage from './pages/HomePage';
import CaptainProfile from './pages/CaptainProfile';
import OwnerProfile from './pages/OwnerProfile';
import NotFoundPage from './pages/NotFoundPage';
import MessagesPage from './pages/MessagesPage';
import SettingsPage from './pages/SettingsPage';



function App() {

  const userType: "captain" | "owner" | "user" = "captain";

  return (
    <Router>
      <Routes>
       
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-code" element={<VerifyCode />} />

        <Route
          path="/dashboard"
          element={
            <MainLayout userType={userType}>
              <Dashboard />
            </MainLayout>
          }
        />

        <Route
          path="/booking"
          element={
            <MainLayout userType={userType}>
              <BookingForm />
            </MainLayout>
          }
        />
        <Route
          path="/booking-details"
          element={
            <MainLayout userType={userType}>
              <BookingDetails />
            </MainLayout>
          }
        />
        <Route
          path="/captain-schedule"
          element={
            <MainLayout userType={userType}>
              <CaptainSchedule />
            </MainLayout>
          }
        />
        <Route
          path="/notifications"
          element={
            <MainLayout userType={userType}>
              <NotificationsPage />
            </MainLayout>
          }
        />
        <Route
          path="/user-profile"
          element={
            <MainLayout userType={userType}>
              <UserProfile />
            </MainLayout>
          }
        />
        <Route
          path="/bookings"
          element={
            <MainLayout userType={userType}>
              <BookingsPage />
            </MainLayout>
          }
        />
        <Route
          path="/home"
          element={
            <MainLayout userType={userType}>
              <HomePage />
            </MainLayout>
          }
        />
        <Route
          path="/captain-profile"
          element={
            <MainLayout userType={userType}>
              <CaptainProfile />
            </MainLayout>
          }
        />
        <Route
          path="/owner-profile"
          element={
            <MainLayout userType={userType}>
              <OwnerProfile />
            </MainLayout>
          }
        />
        <Route
          path="*"
          element={
            <MainLayout userType={userType}>
              <NotFoundPage />
            </MainLayout>
          }
        />
        <Route
          path="messages"
          element={
            <MainLayout userType={userType}>
              <MessagesPage />
            </MainLayout>
          }
        />
        <Route
          path="settings"
          element={
            <MainLayout userType={userType}>
              <SettingsPage />
            </MainLayout>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
