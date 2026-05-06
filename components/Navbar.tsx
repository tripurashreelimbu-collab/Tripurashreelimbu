import Image from "next/image";

const navItems = [
  { label: "System", href: "#solution" },
  { label: "Process", href: "#process" },
  { label: "Results", href: "#results" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-pink-300/90 bg-[linear-gradient(90deg,#ffb8d6_0%,#ff9fc8_48%,#ffc6de_100%)]/95 backdrop-blur-xl">
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8"
        aria-label="Primary navigation"
      >
        <a
          href="#home"
          className="flex flex-col items-center gap-1"
          aria-label="Go to homepage"
        >
          <Image
            src="/tripurashree-logo.png"
            alt="Tripurashree Agency logo"
            width={112}
            height={112}
            className="h-14 w-14 object-contain drop-shadow-[0_6px_10px_rgba(15,23,42,0.22)]"
            priority
          />
          <span className="font-[family-name:var(--font-brand)] text-center text-[13px] font-black leading-none text-slate-950 drop-shadow-[0_1px_0_rgba(255,255,255,0.8)] sm:text-sm">
            Tripurashree Agency
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
            >
              {item.label}
            </a>
          ))}
        </div>

        <a
          href="#book-call"
          className="inline-flex items-center justify-center rounded-full bg-[#008f8b] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-teal-900/15 transition hover:-translate-y-0.5 hover:bg-[#007a77] focus:outline-none focus:ring-4 focus:ring-teal-100"
        >
          Get Customers Now
        </a>
      </nav>
    </header>
  );
}
