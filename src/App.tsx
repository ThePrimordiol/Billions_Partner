import { Routes, Route } from "react-router";
import { Layout } from "./components/Layout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import BecomeProvider from "./pages/BecomeProvider";
import BookService from "./pages/BookService";
import Bookings from "./pages/Bookings";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />
      <Route
        path="/login"
        element={
          <Layout>
            <Login />
          </Layout>
        }
      />
      <Route
        path="/register"
        element={
          <Layout>
            <Register />
          </Layout>
        }
      />
      <Route
        path="/services"
        element={
          <Layout>
            <Services />
          </Layout>
        }
      />
      <Route
        path="/services/:slug"
        element={
          <Layout>
            <ServiceDetail />
          </Layout>
        }
      />
      <Route
        path="/become-provider"
        element={
          <Layout>
            <BecomeProvider />
          </Layout>
        }
      />
      <Route
        path="/book/:providerId"
        element={
          <Layout>
            <BookService />
          </Layout>
        }
      />
      <Route
        path="/bookings"
        element={
          <Layout>
            <Bookings />
          </Layout>
        }
      />
      <Route
        path="/contact"
        element={
          <Layout>
            <Contact />
          </Layout>
        }
      />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route
        path="*"
        element={
          <Layout>
            <NotFound />
          </Layout>
        }
      />
    </Routes>
  );
}
