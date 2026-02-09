import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setViewport } from "./features/app/appSlice";
import { prefersReducedMotion } from "./utils/ally.js";



import AppLayout from "./layouts/AppLayout";
import Home from "./pages/Home";
import Details from "./pages/Details";
import NotFound from "./pages/NotFound";
import Toast from "./components/Toast";

import "./styles/global.scss";
import "./styles/layout.scss";
import "./styles/components.scss";

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const reduce = prefersReducedMotion();
    document.documentElement.dataset.reduceMotion = reduce ? "1" : "0";
  }, []);

  useEffect(() => {
    function onResize() {
      const isMobile = window.matchMedia("(max-width: 767px)").matches;
      dispatch(setViewport(isMobile ? "mobile" : "desktop"));
    }
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [dispatch]);

  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/details" element={<Details />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toast />
    </AppLayout>
  );
}
