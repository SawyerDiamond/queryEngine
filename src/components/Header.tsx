import { useRef } from "react";
import { useLocation, Link } from "react-router-dom";
import { Dithering } from "@paper-design/shaders-react";
import { UserProfile } from "./UserProfile";

export const Header = () => {
  const location = useLocation();
  const isDashboard = location.pathname === "/dashboard";
const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      window.dispatchEvent(new CustomEvent("csv-upload", { detail: { file } }));
    }
    e.target.value = "";
  };

  return (
    <header className="z-10 flex items-stretch justify-between border-b border-faint-line backdrop-blur-[1px]">
      <div className="flex items-stretch">
        {/* Logo square — shader only on dashboard, links home */}
        <Link
          to="/"
          className="relative flex items-center justify-center w-[60px] shrink-0 overflow-hidden border-r border-faint-line hover:bg-starlight/5 transition-colors">
          {isDashboard && (
            <div className="absolute inset-0 opacity-50">
              <Dithering
                width="100%"
                height="100%"
                colorBack="#08090b"
                colorFront="#3eb489"
                shape="warp"
                type="4x4"
                size={1.2}
                speed={0.3}
              />
            </div>
          )}
          <img src="/QE.svg" alt="QEng" className="relative z-10 w-7 h-7" />
        </Link>

        {/* CSV upload — only on dashboard */}
        {isDashboard && (
          <>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              className="hidden"
              onChange={handleCsvUpload}
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 px-4 border-r border-faint-line text-[9px] tracking-[0.15em] text-starlight/60 hover:text-starlight hover:bg-starlight/5 transition-colors cursor-pointer uppercase"
            >
              <span className="text-[11px] leading-none">+</span>
              Upload CSV
            </button>
          </>
        )}
      </div>

      {isDashboard ? (
        <div className="flex items-stretch self-stretch">
          <div className="flex items-center gap-4 text-[9px] tracking-wide px-6">
            <span className="text-starlight/70">
              Status: <span className="text-nebula-teal">Online</span>
            </span>
            <span className="text-starlight/70">
              Tables: <span className="text-starlight">4</span>
            </span>
            <button
              id="schema-trigger"
              className="bg-transparent border border-faint-line px-3 py-1 text-starlight/75 hover:text-starlight hover:border-starlight/50 transition-colors cursor-pointer tracking-wider uppercase"
            >
              Schema
            </button>
            <button
              id="history-trigger"
              className="bg-transparent border border-faint-line px-3 py-1 text-starlight/75 hover:text-starlight hover:border-starlight/50 transition-colors cursor-pointer tracking-wider uppercase"
            >
              History
            </button>
          </div>
          <UserProfile />
        </div>
      ) : null}
    </header>
  );
};
