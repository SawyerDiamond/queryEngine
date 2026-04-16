import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dithering } from "@paper-design/shaders-react";
import { motion, AnimatePresence } from "framer-motion";
import { CornerBracket } from "../components";

type AuthMode = "signin" | "signup";

const BRAND_STATS = [
  { value: "14.8K", label: "Queries Run" },
  { value: "99.9%", label: "Uptime" },
  { value: "142ms", label: "Avg Response" },
];

const inputClass =
  "bg-transparent border border-faint-line px-4 py-3 font-mono text-[13px] tracking-[0.04em] text-starlight w-full transition-all duration-200 focus:outline-none placeholder:text-starlight/20";

export const AuthPage = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => navigate("/dashboard"), 1400);
  };

  return (
    <>
      {/* ─── Fixed full-screen background (extends behind header) ─── */}
      <div className="fixed inset-0 z-0 flex pointer-events-none">
        {/* Left half: orange dithering shader */}
        <div className="w-1/2 relative overflow-hidden">
          <div className="absolute inset-0" style={{ opacity: 0.75 }}>
            <Dithering
              width="100%"
              height="100%"
              colorBack="#08090b"
              colorFront="#e06c2d"
              shape="warp"
              type="4x4"
              size={2.5}
              speed={0.28}
            />
          </div>
          {/* Dark overlay for text readability */}
          <div
            className="absolute inset-0"
            style={{ background: "rgba(8,9,11,0.42)" }}
          />
          {/* Warm vignette */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 35% 55%, rgba(224,108,45,0.12) 0%, transparent 70%)",
            }}
          />
        </div>
        {/* Right half: solid void */}
        <div className="w-1/2" style={{ backgroundColor: "#08090b" }} />
      </div>

      {/* ─── Page content grid ─── */}
      <div
        className="relative z-10 grid h-full overflow-hidden"
        style={{ gridTemplateColumns: "50% 50%" }}>

        {/* ─── Left: Branding ─── */}
        <div className="relative overflow-hidden border-r border-faint-line">
          <div className="absolute inset-0 z-10 flex flex-col p-14 pb-12">

            {/* Center: hero statement fills remaining space */}
            <div className="flex-1 flex items-center">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-starlight leading-[1.08]"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(38px, 5vw, 58px)",
                  fontWeight: 550,
                  textShadow: "0 2px 32px rgba(8,9,11,0.6)",
                }}>
                Natural language<br />to SQL.
              </motion.p>
            </div>

            {/* Bottom: stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex gap-12">
              {BRAND_STATS.map(({ value, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.35 + i * 0.09 }}
                  className="flex flex-col gap-1.5">
                  <span
                    className="text-[26px] font-mono text-nebula-teal tracking-tight leading-none"
                    style={{ textShadow: "0 0 18px rgba(62,180,137,0.4)" }}>
                    {value}
                  </span>
                  <span className="text-[10px] font-mono tracking-[0.2em] text-starlight/65 uppercase">
                    {label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <CornerBracket position="top-left" />
          <CornerBracket position="bottom-right" />
        </div>

        {/* ─── Right: Form ─── */}
        <div
          className="relative flex flex-col overflow-hidden"
          style={{ backgroundColor: "#08090b" }}>
          <CornerBracket position="top-right" />
          <CornerBracket position="bottom-left" />

          {/* Subtle scanline texture */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              opacity: 0.018,
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 23px, rgba(192,176,142,1) 23px, rgba(192,176,142,1) 24px)",
            }}
          />

          <div className="relative z-10 flex-1 flex flex-col justify-center px-14 py-10">
            {/* Mode toggle */}
            <div className="flex border-b border-faint-line mb-8">
              {(["signin", "signup"] as AuthMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`relative px-0 py-2 mr-8 text-[11px] tracking-[0.2em] uppercase font-mono bg-transparent border-none cursor-pointer transition-colors duration-200 ${
                    mode === m
                      ? "text-mars-glow"
                      : "text-starlight/35 hover:text-starlight/65"
                  }`}>
                  {m === "signin" ? "Sign In" : "Sign Up"}
                  {mode === m && (
                    <motion.div
                      layoutId="auth-tab-indicator"
                      className="absolute bottom-[-1px] left-0 right-0 h-[2px]"
                      style={{ backgroundColor: "#e06c2d" }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Form */}
            <AnimatePresence mode="wait">
              <motion.form
                key={mode}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                onSubmit={handleSubmit}
                className="flex flex-col gap-5">
                <div className="text-[9px] uppercase tracking-wider text-starlight/90 font-bold mb-2 font-mono">
                  {mode === "signin" ? "Access Credentials" : "Create Account"}
                </div>

                {mode === "signup" && (
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[9px] tracking-[0.22em] text-starlight/50 uppercase font-mono font-bold">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Sawyer Diamond"
                      className={inputClass}
                      onFocus={(e) => {
                        e.currentTarget.style.borderColor = "rgba(224,108,45,0.55)";
                        e.currentTarget.style.boxShadow = "0 0 0 1px rgba(224,108,45,0.1)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor = "";
                        e.currentTarget.style.boxShadow = "";
                      }}
                    />
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] tracking-[0.22em] text-starlight/50 uppercase font-mono font-bold">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="operator@queryengine.io"
                    className={inputClass}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "rgba(224,108,45,0.55)";
                      e.currentTarget.style.boxShadow = "0 0 0 1px rgba(224,108,45,0.1)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = "";
                      e.currentTarget.style.boxShadow = "";
                    }}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] tracking-[0.22em] text-starlight/50 uppercase font-mono font-bold">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className={inputClass}
                    onFocus={(e) => {
                      e.currentTarget.style.borderColor = "rgba(224,108,45,0.55)";
                      e.currentTarget.style.boxShadow = "0 0 0 1px rgba(224,108,45,0.1)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.borderColor = "";
                      e.currentTarget.style.boxShadow = "";
                    }}
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isLoading}
                  whileTap={{ scale: isLoading ? 1 : 0.99 }}
                  className="mt-2 px-6 py-4 font-mono text-[11px] tracking-[0.22em] uppercase w-full flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                  style={{
                    background: "rgba(224,108,45,0.16)",
                    color: "#e06c2d",
                    border: "1px solid rgba(224,108,45,0.45)",
                  }}
                  onMouseEnter={(e) => {
                    if (!isLoading) {
                      e.currentTarget.style.background = "#e06c2d";
                      e.currentTarget.style.color = "#08090b";
                      e.currentTarget.style.boxShadow = "0 0 28px rgba(224,108,45,0.3)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isLoading) {
                      e.currentTarget.style.background = "rgba(224,108,45,0.16)";
                      e.currentTarget.style.color = "#e06c2d";
                      e.currentTarget.style.boxShadow = "none";
                    }
                  }}>
                  {isLoading ? (
                    <>
                      <span
                        className="loading-spinner"
                        style={{ borderColor: "#e06c2d", borderTopColor: "transparent" }}
                      />
                      AUTHENTICATING...
                    </>
                  ) : mode === "signin" ? (
                    "ACCESS SYSTEM →"
                  ) : (
                    "CREATE ACCOUNT →"
                  )}
                </motion.button>

                {mode === "signin" && (
                  <button
                    type="button"
                    className="bg-transparent border-none text-[9px] tracking-[0.15em] text-starlight/25 hover:text-starlight/55 cursor-pointer transition-colors text-center mt-1">
                    Forgot credentials?
                  </button>
                )}
              </motion.form>
            </AnimatePresence>

            {/* Footer */}
            <div className="mt-auto pt-10">
              <div className="h-px bg-faint-line mb-4" />
              <span className="text-[8px] tracking-[0.18em] text-starlight/20 uppercase">
                QueryEngine · Secure Access · v2.4.1
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
