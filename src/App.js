import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Login from "./pages/Login";
import WorkerRegister from "./pages/WorkerRegister";
import Services from "./pages/Services";
import Signup from "./pages/Signup";
import WorkersList from "./pages/WorkersList";
import ServiceWorkers from "./pages/ServiceWorkers";  // add this import
import Contact from "./pages/Contact";
import Feedback from "./pages/Feedback";



function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:serviceName" element={<ServiceWorkers />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/worker/register" element={<WorkerRegister />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/workers" element={<WorkersList />} />
      </Routes>
    </Router>
  );
}
export default App;
