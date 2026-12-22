import React, { lazy, Suspense } from "react";
import { HashRouter as Router, Route, Routes } from "react-router";

import { FullHeightScreen, Header, ScrollToTop } from "./components";
import { Blog, CV, Home } from "./screens";
import { GlobalStyles } from "./theme";

// Loaded on demand, as three.js makes up most of the code of this website.
const Project = lazy(() =>
  import("./screens/project").then((module) => ({ default: module.Project })),
);

const projectFallback = (
  <FullHeightScreen>
    <Header thin />
  </FullHeightScreen>
);

export const App: React.FC = () => {
  return (
    <>
      <GlobalStyles />
      <Router>
        <ScrollToTop />
        <Routes>
          <Route
            path="/projects/:projectId/*"
            element={
              <Suspense fallback={projectFallback}>
                <Project />
              </Suspense>
            }
          />
          <Route path="/blogs/:blogId/*" element={<Blog />} />
          <Route path="/papers/:blogId/*" element={<Blog />} />
          <Route path="/cv/*" element={<CV />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Router>
    </>
  );
};
