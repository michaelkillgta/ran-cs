import Link from "next/link";
import Image from "next/image";
import logoImg from "@/assets/logo.png";

export function Logo() {
  return (
    <Link href="/" aria-label="R&A Associates home" className="block min-w-0">
      <Image
        src={logoImg}
        alt="R&A Associates company secretaries, celebrating 30 years, 1996 to 2026. Three decades of trust, service and building careers."
        width={1175}
        height={511}
        priority
        className="h-10 w-auto max-w-[min(calc(100vw-5.75rem),14rem)] object-contain object-left sm:h-12 sm:max-w-[16rem] lg:h-[3.75rem] lg:max-w-[18.5rem]"
      />
    </Link>
  );
}
