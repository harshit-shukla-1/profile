import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404: no page at", location.pathname);
  }, [location.pathname]);

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-6 font-serif text-6xl tracking-tight sm:text-7xl">
          Lost in <span className="italic text-muted-foreground">history.</span>
        </h1>
        <p className="mt-6 text-muted-foreground">This page doesn't exist.</p>
        <a
          href="/"
          className="mt-10 inline-flex rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background"
        >
          Back home
        </a>
      </div>
    </main>
  );
};

export default NotFound;
