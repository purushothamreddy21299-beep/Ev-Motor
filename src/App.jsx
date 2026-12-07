
import { Navigate, Route, Routes } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./Home";
import Motorcycles from "./pages/Motorcycles";
import EVCars from "./pages/EVCars";
import EVAutos from "./pages/EVAutos";
import Service from "./pages/Service";
import Footer from "./components/Footer";
import Ride from "./pages/Ride";
import ScrollToTop from "./pages/ScrollToTop";
import Signup from "./Signup";
import AboutUs from "./AboutUs";
import ThemeLamp from "./ThemeLamp/ThemeLamp";



function App() {
  return (
    <>
      <Navbar />

      <ScrollToTop />
      <ThemeLamp />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/home" element={<Home />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/aboutus" element={<AboutUs />} />

        <Route path="/motorcycles" element={<Motorcycles />} />

        <Route path="/cars" element={<EVCars />} />

        <Route path="/autos" element={<EVAutos />} />

        <Route path="/service" element={<Service />} />

        <Route path="/Ride" element={<Ride />} />

        <Route
          path="/aboutus"
          element={<Navigate to="/AboutUs" replace />}
        />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
