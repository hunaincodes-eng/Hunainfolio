import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import SmoothScrolling from "./hooks/SmoothScrolling.jsx";
import { BrowserRouter } from "react-router-dom";
import Chilli from "./Components/Chilli.jsx";
import Footer from "./Components/Footer.jsx";
import Header from "./Components/Header.jsx";
import Loader from "./Components/Loader.jsx";
import LandingHero from "./Sections/home/LandingHero.jsx";
import Dotbackground from "./Components/Dotbackground.jsx";
import Mousemove from "./Components/Mousemove.jsx";
import Projects from "./Sections/projects/Projects.jsx";
import Ourservices from "./Sections/services/OurServices.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SmoothScrolling>
    <BrowserRouter>
      <Dotbackground/>
      <div className="relative z-99">
    {/* <Loader /> */}
    {/* <Mousemove/> */}
        <Chilli />
        <Header />
        <App />
    <Footer/>
      </div>
      </BrowserRouter>
    </SmoothScrolling>
  </StrictMode>
);
