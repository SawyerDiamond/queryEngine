export const Header = () => (
  <header className="z-10 flex justify-between items-center px-10 border-b border-faint-line backdrop-blur-sm">
    <div className="text-xs tracking-[0.2em] uppercase font-bold">
      Query://Engine <span className="text-mars-glow ml-2.5">V.04</span>
    </div>
    <div className="text-[9px] tracking-[0.2em] flex gap-5 opacity-70">
      <span>Lat: 12.9832°</span>
      <span>Long: 44.0021°</span>
      <span>Net: Secure</span>
    </div>
  </header>
);
