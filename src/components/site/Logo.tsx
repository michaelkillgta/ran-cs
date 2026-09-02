import Link from "next/link";
import Image from "next/image";
import logoImg from "@/assets/logo.png";

export function Logo() {
  return (
    <Link
      href="/"
      aria-label="R&A Associates home"
      className="relative z-[60] block min-w-0 bg-background px-0.5 py-0.5 md:px-1 md:pb-2 lg:-mb-24 lg:px-1.5 lg:pb-3 lg:pt-1 lg:shadow-[0_18px_30px_-22px_rgba(21,36,78,0.45)]"
    >
      <Image
        src={logoImg}
        alt="R&A Associates company secretaries, celebrating 30 years, 1996 to 2026. Three decades of trust, service and building careers."
        width={1175}
        height={511}
        priority
        className="h-12 w-auto max-w-[min(calc(100vw-5.75rem),15.5rem)] object-contain object-left sm:h-14 sm:max-w-[18rem] lg:h-[10rem] lg:max-w-[34rem]"
      />
    </Link>
  );
}
