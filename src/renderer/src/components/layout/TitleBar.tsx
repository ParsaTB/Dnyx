import logo from "@/assets/dnyx-logo-transparent.png";

export function TitleBar() {
  return (
    <header className="fixed top-0 z-999 flex h-9 w-full items-center border-b border-white/[0.05] bg-[#080f1d] px-4">
      <div className="pointer-events-none flex items-center gap-2">
        <img
          src={logo}
          alt="Dnyx logo"
          className="size-4 object-contain"
        />

        <span className="text-xs font-semibold text-slate-300">
          Dnyx DNS Manager
        </span>
      </div>

      <div className="h-full flex-1" />
    </header>
  );
}