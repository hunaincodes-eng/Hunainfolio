import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import SmoothScrolling from "./hooks/SmoothScrolling.jsx";
import { BrowserRouter } from "react-router-dom";
import Chilli from "./Components/Chilli.jsx";
import Footer from "./Components/Footer.jsx";
import Header from "./Components/Header.jsx";
import TechStack from "./Sections/skills/TechStack.jsx";
import Loader from "./Components/Loader.jsx";
import Impactfulldesign from "./Sections/about/ImpactfulDesign.jsx";
import LandingHero from "./Sections/home/LandingHero.jsx";
import Aboutme from "./Sections/about/Aboutme.jsx";
import Dotbackground from "./Components/Dotbackground.jsx";
import Mousemove from "./Components/Mousemove.jsx";
import OurClients from "./Sections/about/OurClients.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SmoothScrolling>
      <BrowserRouter>
      <Dotbackground/>
      <div className="relative z-99">
    {/* <Loader /> */}
    {/* <Mousemove/> */}
        {/* <Chilli /> */}
        {/* <Header /> */}
        {/* <App /> */}
        <div className="h-screen w-full bg-blue-200"></div>
      <OurClients />
        <div className="h-screen w-full bg-blue-200"></div>

      </div>
        
    
      </BrowserRouter>
    </SmoothScrolling>
  </StrictMode>
);
