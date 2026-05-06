import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Image
            src="/tripurashree-logo.png"
            alt="Tripurashree Agency logo"
            width={80}
            height={80}
            className="h-12 w-12 object-contain drop-shadow-[0_5px_8px_rgba(15,23,42,0.2)]"
          />
          <p className="font-bold text-slate-950">Tripurashree Agency</p>
        </div>
        <address className="not-italic">
          <a href="mailto:tripurashreelimbu@gmail.com" className="hover:text-emerald-700">
            tripurashreelimbu@gmail.com
          </a>
          <span className="mx-3 text-slate-300">|</span>
          <a href="tel:+9779800000000" className="hover:text-emerald-700">
            +977 9800000000
          </a>
        </address>
      </div>
    </footer>
  );
}
