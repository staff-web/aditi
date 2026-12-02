import { ChevronRight } from "lucide-react";
import { Link } from "react-router";

export function PerspectivesInnovationPage() {
  return (
    <main className="relative min-h-[75svh] overflow-hidden bg-[#050506] px-6 pb-28 pt-40 text-white sm:px-10 lg:px-16 lg:pt-52">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(181,29,57,.22),transparent_36%),linear-gradient(120deg,#050506,#11070b_60%,#050506)]" />
      <div className="relative mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[.18em] text-white/75">
          <Link to="/" className="hover:text-white">Home</Link>
          <ChevronRight className="size-3.5" />
          <span>Ecosystem</span>
          <ChevronRight className="size-3.5" />
          <span className="text-[#ff859d]">Perspectives &amp; Innovation</span>
        </div>
        <h1 className="mt-14 max-w-6xl text-[clamp(3.2rem,8.5vw,7.5rem)] font-semibold leading-[.9] tracking-[-.06em] text-white">
          Perspectives &amp; Innovation
        </h1>
      </div>
    </main>
  );
}

export default PerspectivesInnovationPage;
