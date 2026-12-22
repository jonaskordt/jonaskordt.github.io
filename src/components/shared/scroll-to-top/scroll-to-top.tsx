import React, { useLayoutEffect } from "react";
import { NavigationType, useLocation, useNavigationType } from "react-router";

/** Scrolls to the top when a link is opened, but not when navigating back. */
export const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (navigationType !== NavigationType.Push) return;

    // Small screens scroll the window, all others scroll the root element.
    window.scrollTo(0, 0);
    document.getElementById("root")?.scrollTo(0, 0);
  }, [pathname, navigationType]);

  return null;
};
