import { useCallback, useState } from "react";
import LoadingScreen from "@/components/layout/LoadingScreen";
import AppRoutes from "@/routes/AppRoutes";

const shouldShowLoader = () => {
  try {
    return (
      !sessionStorage.seen &&
      !window.matchMedia("(prefers-reduced-motion:reduce)").matches
    );
  } catch {
    return false;
  }
};

export default function App() {
  const [loading, setLoading] = useState(shouldShowLoader);
  const finish = useCallback(() => {
    setLoading(false);
    try {
      sessionStorage.seen = 1;
    } catch {}
  }, []);
  return loading ? <LoadingScreen onDone={finish} /> : <AppRoutes />;
}
