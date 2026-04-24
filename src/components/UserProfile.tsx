import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

const USER = {
  name: "Sawyer Diamond",
  email: "sawyer@queryengine.io",
  role: "Data Engineer",
  plan: "Pro",
  initials: "SD",
  memberSince: "Apr 2026",
  stats: [
    { label: "Queries Run", value: "1,247" },
    { label: "Tables", value: "12" },
    { label: "Saved Queries", value: "3" },
    { label: "Avg Response", value: "142ms" },
  ],
};

const MENU_ITEMS = [
  { icon: "◈", label: "Profile", shortcut: "⌘P", danger: false },
  { icon: "⚙", label: "Settings", shortcut: "⌘,", danger: false },
  { icon: "⬡", label: "API Keys", shortcut: null, danger: false },
  { icon: "⊞", label: "Usage & Billing", shortcut: null, danger: false },
];

const mono: React.CSSProperties = { fontFamily: "var(--font-mono)" };

function MenuItem({
  icon, label, shortcut, onClick, danger = false,
}: {
  icon: string; label: string; shortcut?: string | null; onClick?: () => void; danger?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        width: "100%",
        alignItems: "center",
        gap: "12px",
        padding: "9px 18px",
        background: hovered
          ? danger
            ? "rgba(224,108,45,0.06)"
            : "rgba(192,176,142,0.05)"
          : "transparent",
        border: "none",
        cursor: "pointer",
        textAlign: "left",
        transition: "background 0.12s",
        ...mono,
      }}>
      <span
        style={{
          fontSize: "12px",
          width: "16px",
          flexShrink: 0,
          color: hovered
            ? danger ? "#e06c2d" : "#c0b08e"
            : "rgba(192,176,142,0.4)",
          transition: "color 0.12s",
        }}>
        {icon}
      </span>
      <span
        style={{
          flex: 1,
          fontSize: "10px",
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          color: hovered
            ? danger ? "#e06c2d" : "#c0b08e"
            : danger ? "rgba(224,108,45,0.55)" : "rgba(192,176,142,0.55)",
          transition: "color 0.12s",
        }}>
        {label}
      </span>
      {shortcut && (
        <span
          style={{
            fontSize: "8px",
            letterSpacing: "0.1em",
            color: "rgba(192,176,142,0.18)",
            ...mono,
          }}>
          {shortcut}
        </span>
      )}
    </button>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ backgroundColor: "#08090b", padding: "14px 16px" }}>
      <div style={{ fontSize: "8px", letterSpacing: "0.16em", color: "rgba(192,176,142,0.32)", textTransform: "uppercase", marginBottom: "5px", ...mono }}>
        {label}
      </div>
      <div style={{ fontSize: "15px", letterSpacing: "-0.01em", color: "#3eb489", fontWeight: "bold", ...mono }}>
        {value}
      </div>
    </div>
  );
}

export const UserProfile = () => {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        triggerRef.current && !triggerRef.current.contains(e.target as Node) &&
        dropdownRef.current && !dropdownRef.current.contains(e.target as Node)
      ) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const dropdown = (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={dropdownRef}
          initial={{ opacity: 0, y: -8, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.97 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "fixed",
            top: "61px",
            right: "0px",
            width: "320px",
            zIndex: 9999,
            backgroundColor: "#08090b",
            border: "1px solid rgba(192,176,142,0.14)",
            boxShadow: "0 20px 64px rgba(0,0,0,0.8), 0 0 0 1px rgba(192,176,142,0.04)",
            overflow: "hidden",
          }}>

          {/* Header with subtle gradient */}
          <div
            style={{
              padding: "20px 18px 16px",
              borderBottom: "1px solid rgba(192,176,142,0.1)",
              background: "linear-gradient(160deg, rgba(224,108,45,0.06) 0%, transparent 60%)",
            }}>
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              {/* Avatar */}
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "13px",
                  fontWeight: "bold",
                  letterSpacing: "0.06em",
                  flexShrink: 0,
                  background: "linear-gradient(135deg, rgba(224,108,45,0.2) 0%, rgba(224,108,45,0.08) 100%)",
                  border: "1px solid rgba(224,108,45,0.45)",
                  color: "#e06c2d",
                  ...mono,
                }}>
                {USER.initials}
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: "13px", letterSpacing: "0.04em", color: "#c0b08e", fontWeight: "bold", lineHeight: 1, marginBottom: "5px", ...mono }}>
                  {USER.name}
                </div>
                <div style={{ fontSize: "9px", letterSpacing: "0.1em", color: "rgba(192,176,142,0.38)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", ...mono }}>
                  {USER.email}
                </div>
              </div>
            </div>

            {/* Badges row */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "14px" }}>
              <span style={{
                fontSize: "8px", letterSpacing: "0.2em", padding: "3px 9px",
                textTransform: "uppercase", fontWeight: "bold", ...mono,
                background: "rgba(224,108,45,0.12)", border: "1px solid rgba(224,108,45,0.35)", color: "#e06c2d",
              }}>
                {USER.plan}
              </span>
              <span style={{ fontSize: "8px", letterSpacing: "0.14em", color: "rgba(192,176,142,0.3)", textTransform: "uppercase", ...mono }}>
                {USER.role}
              </span>
              <span style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "5px" }}>
                <span style={{ width: "5px", height: "5px", borderRadius: "50%", backgroundColor: "#3eb489", flexShrink: 0 }} />
                <span style={{ fontSize: "8px", letterSpacing: "0.14em", color: "rgba(62,180,137,0.65)", textTransform: "uppercase", ...mono }}>
                  Online
                </span>
              </span>
            </div>
          </div>

          {/* Stats grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1px",
            backgroundColor: "rgba(192,176,142,0.1)",
            borderBottom: "1px solid rgba(192,176,142,0.1)",
          }}>
            {USER.stats.map(({ label, value }) => (
              <Stat key={label} label={label} value={value} />
            ))}
          </div>

          {/* Menu items */}
          <div style={{ padding: "6px 0" }}>
            {MENU_ITEMS.map((item) => (
              <MenuItem key={item.label} {...item} onClick={() => setOpen(false)} />
            ))}
            <div style={{ height: "1px", backgroundColor: "rgba(192,176,142,0.1)", margin: "6px 18px" }} />
            <MenuItem icon="↗" label="Sign Out" onClick={() => setOpen(false)} danger />
          </div>

          {/* Footer */}
          <div style={{
            padding: "10px 18px",
            borderTop: "1px solid rgba(192,176,142,0.08)",
            background: "rgba(192,176,142,0.015)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}>
            <span style={{ fontSize: "7.5px", letterSpacing: "0.15em", color: "rgba(192,176,142,0.18)", textTransform: "uppercase", ...mono }}>
              Since {USER.memberSince}
            </span>
            <span style={{ fontSize: "7.5px", letterSpacing: "0.12em", color: "rgba(192,176,142,0.18)", textTransform: "uppercase", ...mono }}>
              Last active: just now
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="relative flex items-stretch self-stretch">
      <button
        ref={triggerRef}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2.5 px-4 border-l border-faint-line text-[10px] tracking-[0.12em] text-starlight/65 hover:text-starlight hover:bg-starlight/5 transition-all duration-200 cursor-pointer bg-transparent h-full">
        <div
          className="w-[22px] h-[22px] flex items-center justify-center text-[8px] font-bold leading-none shrink-0 transition-all pl-[1px] duration-200"
          style={{
            background: open ? "rgba(224,108,45,0.25)" : "rgba(224,108,45,0.12)",
            border: open ? "1px solid rgba(224,108,45,0.6)" : "1px solid rgba(224,108,45,0.35)",
            color: "#e06c2d",
          }}>
          {USER.initials}
        </div>
        <span className="hidden sm:block uppercase font-mono">
          {USER.name.split(" ")[0]}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="text-[8px] opacity-40"
          style={{ display: "inline-block" }}>
          ▾
        </motion.span>
      </button>

      {createPortal(dropdown, document.body)}
    </div>
  );
};
