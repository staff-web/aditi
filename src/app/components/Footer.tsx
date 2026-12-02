import { ArrowUpRight, Facebook, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { Link } from "react-router";

const quickLinks = [
  ["About Us", "/who-we-are/about-aditi"],
  ["Software Development", "/what-we-do/software-development"],
  ["Our Products", "/products"],
  ["Portfolio", "/portfolio"],
  ["Perspectives & Innovation", "/perspectives-innovation"],
  ["Careers", "/careers"],
] as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#ff5c7c]/30 bg-[radial-gradient(circle_at_22%_18%,rgba(255,64,99,.38),transparent_42%),radial-gradient(circle_at_82%_85%,rgba(229,34,70,.32),transparent_48%),linear-gradient(135deg,#120509_0%,#6e091e_46%,#b51d39_82%,#3a0511_100%)] px-5 py-20 text-white">
      <div className="absolute inset-4 grid grid-cols-4 grid-rows-3">
        {Array.from({ length: 12 }).map((_, index) => <div key={index} className="rounded-xl border border-white/[.09]" />)}
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,140,162,.16),transparent_45%)]" />
      <div className="relative mx-auto max-w-[1370px]">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr_1fr]">
          <div className="hidden flex-col justify-between py-5 font-mono text-xs font-semibold uppercase tracking-[.16em] text-white/95 lg:flex">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-fit rounded-lg border border-white/25 bg-white/[.08] px-4 py-2 transition hover:border-white/50 hover:bg-white/[.16]">Facebook</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="ml-20 w-fit rounded-lg border border-white/25 bg-white/[.08] px-4 py-2 transition hover:border-white/50 hover:bg-white/[.16]">LinkedIn</a>
          </div>
          <div className="rounded-[28px] border border-white/20 bg-[linear-gradient(145deg,rgba(28,12,18,0.88),rgba(10,6,9,0.92)_52%,rgba(120,16,38,0.72)_100%)] p-7 shadow-[0_18px_38px_-14px_rgba(0,0,0,.6),inset_0_1px_0_rgba(255,255,255,.24)] sm:p-10">
            <h2 className="text-3xl font-semibold tracking-[-.04em] text-white">Contact Us</h2>
            <div className="mt-8 space-y-5 text-[15px] text-white/95">
              <a href="mailto:tech.consult@aditi.com.kh" className="flex items-center gap-4 hover:text-[#ff9eb0]"><Mail className="size-4 shrink-0 text-[#ff859d]" />tech.consult@aditi.com.kh</a>
              <a href="tel:+85511326231" className="flex items-center gap-4 hover:text-[#ff9eb0]"><Phone className="size-4 shrink-0 text-[#ff859d]" />(+855) 11-326-231</a>
              <a href="https://t.me/ADITI_CAMSOLUTION" target="_blank" rel="noreferrer" className="flex items-center gap-4 hover:text-[#ff9eb0]"><Send className="size-4 shrink-0 text-[#ff859d]" />@ADITI_CAMSOLUTION</a>
              <a href="https://maps.google.com/?q=Phnom+Penh+Cambodia" target="_blank" rel="noreferrer" className="flex items-start gap-4 leading-6 hover:text-[#ff9eb0]">
                <MapPin className="mt-1 size-4 shrink-0 text-[#ff859d]" />
                #10, Street 3 via street 269, Borey Pipop Thmey Cambodian Redcross (st 271), Sangkat Teuk Laak III, Khan Toulkok, Phnom Penh, Cambodia.
              </a>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-8 border-t border-white/15 pt-8">
              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[.18em] text-white/85">Quick Links</h3>
                <div className="mt-5 space-y-3 text-[15px]">
                  {quickLinks.map(([label, path]) => <Link key={path} to={path} className="block w-fit font-medium text-white/90 hover:text-[#ff9eb0]">{label}</Link>)}
                </div>
              </div>
              <div>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[.18em] text-white/85">Ecosystem</h3>
                <div className="mt-5 space-y-3 text-[15px] text-white/90">
                  <Link to="/" className="block w-fit font-medium hover:text-[#ff9eb0]">ADITI</Link>
                  <Link to="/what-we-do/digital-transformation" className="block w-fit font-medium hover:text-[#ff9eb0]">Cloud Practice</Link>
                  <Link to="/what-we-do/engineers-outsourcing" className="block w-fit font-medium hover:text-[#ff9eb0]">Engineering Network</Link>
                  <Link to="/contact" className="block w-fit font-medium hover:text-[#ff9eb0]">Contact Us</Link>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-12 py-5 lg:items-end">
            <a href="https://maps.google.com/?q=Phnom+Penh+Cambodia" className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/[.08] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[.16em] text-white transition hover:border-white/50 hover:bg-white/[.16]">Map <ArrowUpRight className="size-3.5" /></a>
            <div className="flex gap-3">
              <a href="https://facebook.com" aria-label="Facebook" className="grid size-12 place-items-center rounded-full border border-white/30 bg-white/[.10] text-white hover:bg-white hover:text-[#9a102c]"><Facebook className="size-4" /></a>
              <a href="https://linkedin.com" aria-label="LinkedIn" className="grid size-12 place-items-center rounded-full border border-white/30 bg-white/[.10] text-white hover:bg-white hover:text-[#9a102c]"><Linkedin className="size-4" /></a>
              <a href="https://t.me/ADITI_CAMSOLUTION" aria-label="Telegram" className="grid size-12 place-items-center rounded-full border border-white/30 bg-white/[.10] text-white hover:bg-white hover:text-[#9a102c]"><Send className="size-4" /></a>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-white/15 pt-6 font-mono text-xs uppercase tracking-[.14em] text-white/85 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} ADITI. All rights reserved.</span>
          <div className="flex gap-5"><span>Privacy</span><span>Terms</span></div>
        </div>
      </div>
    </footer>
  );
}
