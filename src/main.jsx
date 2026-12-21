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
import Dotbackground from "./Components/Dotbackground.jsx";
import Mousemove from "./Components/Mousemove.jsx";
import Aboutus from "./Sections/about/Aboutus.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SmoothScrolling>
    <BrowserRouter>
      <Dotbackground/>
      <div className="relative z-99">
    <Loader />
    {/* <Mousemove/> */}
        {/* <Chilli /> */}
        {/* <Header /> */}
        {/* <App /> */}
    <div className="h-screen w-full bg-red-500"></div>
        <Aboutus />
    <div className="h-screen w-full bg-red-500"></div>

    <Footer/>
      </div>
      </BrowserRouter>
    </SmoothScrolling>
  </StrictMode>
);
