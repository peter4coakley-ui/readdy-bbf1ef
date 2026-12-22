import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { business } from "@/data/business";

export function StickyCall() {
  const navigate = useNavigate();

  const goToForm = () => {
    const target = document.getElementById("estimate");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      return;
    }
    navigate("/");
    window.setTimeout(() => {
      document.getElementById("estimate")?.scrollIntoView({ behavior: "smooth" });
    }, 320);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-2 border-t border-foreground-950/10 lg:hidden">
      <a
        href={business.phoneHref}
        className="flex items-center justify-center gap-2 bg-foreground-950 py-3.5 font-label text-[13px] tracking-[0.1em] text-background-50"
      >
        <i className="ri-phone-fill text-primary-500"></i> Call Billy
      </a>
      <button
        type="button"
        onClick={goToForm}
        className="flex cursor-pointer items-center justify-center gap-2 bg-primary-500 py-3.5 font-label text-[13px] tracking-[0.1em] text-background-50"
      >
        <i className="ri-mail-send-line"></i> Get an Estimate
      </button>
    </div>
  );
}

const STORAGE_KEY = "bo-cookie-notice";

export function CookieNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      setVisible(false);
    }
  }, []);

  const dismiss = () => {
    try {
      window.localStorage.setItem(STORAGE_KEY, "acknowledged");
    } catch {
      /* storage unavailable */
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-[64px] left-3 right-3 z-50 border border-background-50/15 bg-foreground-950/95 p-4 shadow-2xl backdrop-blur-sm lg:bottom-6 lg:left-6 lg:right-auto lg:max-w-[420px]">
      <div className="flex items-start gap-3">
        <i className="ri-shield-keyhole-line mt-0.5 text-primary-500"></i>
        <div>
          <p className="text-[13px] leading-relaxed text-background-50/75">
            This site uses only essential browser storage to remember this notice. If analytics is
            enabled later, it will be described in our{" "}
            <Link to="/cookie-policy" className="text-background-50 underline decoration-primary-500 underline-offset-2">
              Cookie Notice
            </Link>
            .
          </p>
          <div className="mt-3 flex items-center gap-3">
            <button
              type="button"
              onClick={dismiss}
              className="cursor-pointer bg-primary-500 px-4 py-2 font-label text-[11.5px] tracking-[0.12em] text-background-50 transition-colors hover:bg-primary-600"
            >
              Got it
            </button>
            <Link
              to="/privacy-policy"
              className="text-[12px] text-background-50/50 underline underline-offset-2 hover:text-background-50"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}