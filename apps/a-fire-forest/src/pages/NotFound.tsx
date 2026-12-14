import { useLocation } from "react-router-dom";
import { media } from "@shared/lib/site";
import { Btn, FireBackdrop, useTitle } from "../lib/ui";

const GONE = /\/wp-content\/|\/wp-admin|\/wp-includes\/|\/wp-login\.php|\/xmlrpc\.php|\/category\/|\/tag\//;

export default function NotFound() {
  const { pathname, search } = useLocation();
  const gone = GONE.test(pathname) || /[?&]p=\d+/.test(search);
  useTitle(gone ? "Page Removed | Mount Kailash Rejuvenation Centre, Saint Lucia" : "Lost in the Forest | 404 | Mount Kailash Rejuvenation Centre", "The page you're looking for may have moved, but your journey back to balance starts here.");
  return (
    <section className="relative -mt-[76px] flex min-h-[100svh] items-center overflow-hidden lg:-mt-[96px]">
      <FireBackdrop src={media.gardenTourWide} alt="" embers={22} eager overlay="radial-gradient(ellipse at 50% 60%, rgba(13,18,14,.7) 0%, rgba(13,18,14,.92) 60%, #0d120e 100%)" />
      <div className="wrap relative flex w-full flex-col items-center gap-6 pt-24 text-center">
        <span aria-hidden="true" className="text-[clamp(110px,20vw,220px)] font-light italic leading-none text-flame" style={{ textShadow: "0 0 60px rgba(255,140,60,.45)" }}>{gone ? "410" : "404"}</span>
        <h1 className="m-0 text-[clamp(36px,5vw,64px)] font-light leading-tight">{gone ? "This page is gone for good" : "Lost in the forest?"}</h1>
        <p className="m-0 max-w-xl text-[19px] leading-relaxed text-body">{gone ? "This address belonged to our old website and has been permanently removed. Everything from Mount Kailash Rejuvenation Centre now lives on the pages below." : "The path you're looking for may have moved, but your journey back to balance starts here."}</p>
        <div className="flex flex-wrap justify-center gap-3"><Btn to="/" size="lg">Return home</Btn><Btn to="/shop" v="ghost" size="lg">Shop remedies</Btn></div>
        <p className="m-0 mt-4 break-all text-[13px] uppercase tracking-[0.14em] text-stone">Missing path: {pathname}</p>
      </div>
    </section>
  );
}
