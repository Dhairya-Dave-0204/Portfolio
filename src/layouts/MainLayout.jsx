import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CommandPalette from "@/components/CommandPalette/CommandPalette";
import { useCommandPalette } from "@/components/CommandPalette/useCommandPalette";
import { useScrollToTop } from "@/hooks/useScrollToTop";
import { getProjectBySlug } from "@/data/projects";
import { profile } from "@/data/profile";

const pageTitle = (pathname) => {
  const segment = pathname.split("/").pop();
  if (!segment) return profile.name;
  const label =
    getProjectBySlug(segment)?.name ??
    segment[0].toUpperCase() + segment.slice(1);
  return `${label} | ${profile.name}`;
};

export default function MainLayout() {
  const { pathname } = useLocation();
  const reduced = useReducedMotion();
  const { dialogRef, open } = useCommandPalette();
  useScrollToTop(pathname);
  useEffect(() => {
    document.title = pageTitle(pathname);
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <Navbar onOpenPalette={open} />
      <motion.main
        id="main"
        key={pathname}
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.2 }}
      >
        <Outlet />
      </motion.main>
      <Footer />
      <CommandPalette dialogRef={dialogRef} />
    </MotionConfig>
  );
}
