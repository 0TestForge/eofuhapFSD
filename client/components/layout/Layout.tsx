import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const isCheckout = location.pathname.startsWith("/checkout");
  return (
    <div className={isCheckout ? "min-h-screen bg-[#00140d] text-foreground relative" : "min-h-screen bg-gradient-to-b from-[#0b0d1a] via-[#0f1224] to-[#0b0d1a] text-foreground relative"}>
      {/* decorative site background accents */}
      {!isCheckout && (
        <div className="pointer-events-none fixed inset-0 z-0">
          {/* grid pattern */}
          <div className="absolute inset-0 bg-grid opacity-35" />
          {/* top-to-bottom green wash (subtle, full height) */}
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-700/10 via-emerald-600/5 to-transparent" />
          {/* soft blobs */}
          <div className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="absolute bottom-[-6rem] right-1/5 h-80 w-80 rounded-full bg-teal-400/10 blur-[100px]" />
        </div>
      )}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-primary text-primary-foreground px-3 py-2 rounded-md"
      >
        Skip to content
      </a>
      {isCheckout ? (
        <>
          <div className="fixed top-0 left-0 z-[100] w-full border-b border-white/5 bg-inherit">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Fd298c54982d64a0783c9a8a3d1e480c1%2F895a77baa4fa4ccf81de8c6f483cb28a?format=webp&width=800"
              alt="Checkout banner"
              className="w-full h-16 md:h-24 object-cover cursor-pointer"
              onClick={() => navigate('/')}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') navigate('/'); }}
            />
          </div>
          <div className="h-16 md:h-24" />
        </>
      ) : (
        <SiteHeader />
      )}
      <main id="main" className="relative">
        <Outlet />
      </main>
      {isCheckout ? null : <SiteFooter />}
    </div>
  );
}
