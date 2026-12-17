import Link from "next/link";
import MapleLeafMark from "./MapleLeafMark";

export default function MarketingNav({ active = "" }: { active?: string }) {
  const link = (href: string, label: string) => (
    <Link
      key={href}
      href={href}
      className={`text-[14.5px] font-semibold ${active === href ? "text-maple" : "text-ink2 hover:text-ink"}`}
    >
      {label}
    </Link>
  );
  return (
    <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur border-b border-line">
      <div className="max-w-[1240px] mx-auto px-5 h-[74px] flex items-center gap-8">
        <Link href="/" className="flex items-center gap-2.5">
          <MapleLeafMark size={30} />
          <span className="font-display font-extrabold text-[20px] tracking-tight">
            Nexvar Math <span className="text-maple">Academy</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 ml-4">
          {link("/", "Home")}
          {link("/grades", "Grades")}
          {link("/grades/6", "Curriculum")}
          {link("/#pricing", "Pricing")}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <Link href="/sign-in" className="text-[14.5px] font-semibold text-ink2 hover:text-ink">
            Sign in
          </Link>
          <Link
            href="/sign-in"
            className="bg-maple hover:bg-maple-deep text-white font-bold text-[14.5px] px-5 py-2.5 rounded-[13px] transition-colors"
          >
            Start free trial
          </Link>
        </div>
      </div>
    </header>
  );
}
