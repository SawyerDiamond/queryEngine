export const Atmosphere = () => (
  <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
    <div
      className="absolute -top-[10%] left-[15%] w-[800px] h-[800px] blur-[60px] animate-pulse-mars"
      style={{
        background:
          "radial-gradient(circle, rgba(224, 108, 45, 0.15) 0%, rgba(224, 108, 45, 0) 70%)",
      }}
    />

    <div
      className="absolute -bottom-[20%] right-[10%] w-[600px] h-[600px] blur-[80px] mix-blend-screen"
      style={{
        background:
          "radial-gradient(circle, rgba(43, 89, 72, 0.2) 0%, rgba(43, 89, 72, 0) 70%)",
      }}
    />

    <div
      className="absolute top-0 left-0 w-full h-full opacity-15 z-[1]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(192, 176, 142, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(192, 176, 142, 0.15) 1px, transparent 1px)",
        backgroundSize: "100px 100px",
      }}
    />
  </div>
);
