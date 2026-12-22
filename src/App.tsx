import React from "react";
import { HashRouter as Router, Route, Routes } from "react-router";

import { Blog, CV, Home, Project } from "./screens";
import { GlobalStyles } from "./theme";

export const App: React.FC = () => {
  return (
    <>
      <GlobalStyles />
      <Router>
        <Routes>
          <Route path="/projects/:projectId/*" element={<Project />} />
          <Route path="/blogs/:blogId/*" element={<Blog />} />
          <Route path="/papers/:blogId/*" element={<Blog />} />
          <Route path="/cv/*" element={<CV />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Router>
    </>
  );
};
