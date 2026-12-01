import Image from "next/image";
import { siteConfig } from "@/content/site";
import { HeaderNav } from "./HeaderNav";

export function Header() {
  const { logo } = siteConfig.brand;

  const logoElement = (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      priority
      className="h-11 w-auto object-contain sm:h-12"
    />
  );

  return (
    <HeaderNav
      items={siteConfig.navigation}
      primaryPhone={siteConfig.contact.primaryPhone}
      primaryPhoneHref={siteConfig.contact.primaryPhoneHref}
      logoElement={logoElement}
    />
  );
}
