
import React, { lazy, Suspense } from "react";

import Home from "./Sections/home/Home";

const Aboutus = lazy(() => import("./Sections/about/Aboutus"));
const TechStack = lazy(() => import("./Sections/skills/TechStack"));
const Ourservices = lazy(() => import("./Sections/services/OurServices"));
const Projects = lazy(() => import("./Sections/projects/Projects"));

const App = () => {
  return (
    <div className="lg:pt-7 pt-6 w-full">

      <div className="fixed inset-0 z-0 grid grid-cols-2 pointer-events-none">
        <div className="h-full w-full border-r border-[#cbcaca]" />
        <div className="h-full w-full" />
      </div>

      <div className="relative z-10 w-full">

        <Home />

        <Suspense fallback={<div className="min-h-screen" />}>
          <Aboutus />
          <TechStack />
          <Ourservices />
          <Projects />
        </Suspense>

      </div>
    </div>
  );
};

export default App;
