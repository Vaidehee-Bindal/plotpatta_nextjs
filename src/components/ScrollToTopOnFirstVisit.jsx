import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTopOnFirstVisit = () => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    // This happens before paint
    window.scrollTo({ top: 0, left: 0 });
  }, [pathname]);

  return null;
};

export default ScrollToTopOnFirstVisit;
