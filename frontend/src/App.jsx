import { Routes, Route, useLocation } from "react-router-dom";

import Header from "./components/Header";
import HomePage from "./components/HomePage";
import FeatureSection from "./components/FeatureSection";
import Footer from "./components/Footer";

import ClientServices from "./components/ClientServices";

import OwnerSignup from "./components/OwnerSignup";
import OwnerLogin from "./components/OwnerLogin";

import BusinessProfile from "./components/BusinessProfile";
import OwnerDashboard from "./components/OwnerDashboard";

import Services from "./components/Services";
import Categories from "./components/Categories";
import Availability from "./components/Availability";
import Appointments from "./components/Appointments";

import BookAppointment from "./components/BookAppointment";

import OwnerLayout from "./components/OwnerLayout";

// import CustomerInfo from "./components/CustomerInfo";
import CheckAppointment from "./components/CheckAppointment";
import CustomerSignup from "./components/CustomerSignup";
import CustomerAppointments from "./components/CustomerAppointments";
import CustomerLogin from "./components/CustomerLogin";

function App() {
  const location = useLocation();

  // ==========================================
  // HIDE PUBLIC HEADER ON OWNER PANEL
  // ==========================================

  const hideHeader =
    location.pathname.startsWith("/OwnerDashboard") ||
    location.pathname.startsWith("/BusinessProfile") ||
    location.pathname.startsWith("/owner/");

  return (
    <>
      {!hideHeader && <Header />}

      <Routes>
        {/* ======================================
            PUBLIC HOME
        ====================================== */}

        <Route
          path="/"
          element={
            <>
              <HomePage />
              <FeatureSection />
              <Footer />
            </>
          }
        />

        {/* ======================================
            PUBLIC SERVICES
        ====================================== */}

        <Route path="/ClientServices" element={<ClientServices />} />

        {/* ======================================
            BOOK APPOINTMENT
        ====================================== */}

        <Route path="/book/:id" element={<BookAppointment />} />

        {/* ======================================
            OWNER AUTH
        ====================================== */}

        <Route path="/OwnerSignup" element={<OwnerSignup />} />

        <Route path="/OwnerLogin" element={<OwnerLogin />} />

        {/* ======================================
            CUSTOMER
        ====================================== */}

        {/* <Route path="/customer-info" element={<CustomerInfo />} /> */}

        <Route path="/check-appointment" element={<CheckAppointment />} />

        <Route path="/customer-signup" element={<CustomerSignup />} />

        <Route path="/customer-appointments"element={<CustomerAppointments />}/>

        <Route path="/customer-login" element={<CustomerLogin />} />

        {/* ======================================
            OWNER PANEL
        ====================================== */}

        <Route element={<OwnerLayout />}>
          {/* Dashboard */}

          <Route path="/OwnerDashboard" element={<OwnerDashboard />} />

          {/* Business Profile */}

          <Route path="/BusinessProfile" element={<BusinessProfile />} />

          {/* Services */}

          <Route path="/owner/services" element={<Services />} />

          {/* Categories */}

          <Route path="/owner/categories" element={<Categories />} />

          {/* Availability */}

          <Route path="/owner/availability" element={<Availability />} />

          {/* Appointments */}

          <Route path="/owner/appointments" element={<Appointments />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
