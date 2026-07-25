import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminRoute from "../components/AdminRoute";
import MainLayout from "../layouts/MainLayout";
import PrivateRoute from "../components/PrivateRoute";

import Home from "../pages/user/Home";
import Login from "../pages/user/Login";
import Register from "../pages/user/Register";
import Hotels from "../pages/user/Hotels";
import HotelDetails from "../pages/user/HotelDetails";
import Booking from "../pages/user/Booking";
import MyBookings from "../pages/user/MyBookings";
import Profile from "../pages/user/Profile";
import EditProfile from "../pages/user/EditProfile";

import Dashboard from "../pages/admin/Dashboard";
import ManageHotels from "../pages/admin/ManageHotels";
import ManageRooms from "../pages/admin/ManageRooms";
import ManageBookings from "../pages/admin/ManageBookings";
import ManageUsers from "../pages/admin/ManageUsers";
import ManageReviews from "../pages/admin/ManageReviews";

function AppRoutes() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/hotels" element={<Hotels />} />

          {/* Protected user routes */}
          <Route element={<PrivateRoute />}>
            <Route path="/hotel/:id" element={<HotelDetails />} />
            <Route path="/booking/:id" element={<Booking />} />
            <Route path="/my-bookings" element={<MyBookings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/profile/edit" element={<EditProfile />} />
          </Route>

          <Route element={<AdminRoute />}>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/hotels" element={<ManageHotels />} />
          <Route path="/admin/rooms" element={<ManageRooms />} />
          <Route path="/admin/bookings" element={<ManageBookings />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/reviews" element={<ManageReviews />} />
        </Route>
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default AppRoutes;