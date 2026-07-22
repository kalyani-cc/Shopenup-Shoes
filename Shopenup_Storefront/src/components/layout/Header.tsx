import Link from "next/link";
import Image from "next/image";
import type { NavItem } from "@/config/navigation";
import { mainNavigation } from "@/config/navigation";
import HeaderActions from "./HeaderActions";
import PincodeInput from "./PincodeInput";

type HeaderProps = {
  activePath?: string;
};

function isActive(href: string | undefined, activePath: string) {
  if (!href) return false;
  if (href === "/") return activePath === "/";
  return activePath === href || activePath.startsWith(`${href}/`);
}

function NavLink({
  item,
  activePath,
}: {
  item: NavItem;
  activePath: string;
}) {
  const active = item.active ?? isActive(item.href, activePath);

  if (!item.href) {
    return <span className="mates-nav-link">{item.label}</span>;
  }

  return (
    <Link
      href={item.href}
      className={`mates-nav-link${active ? " is-active" : ""}`}
    >
      {item.label}
    </Link>
  );
}

export default function Header({ activePath = "/" }: HeaderProps) {
  return (
    <header className="header-area sticky-header">
      <div className="mates-header-shell">
        <button
          type="button"
          className="header-menu-btn d-lg-none"
          data-bs-toggle="offcanvas"
          data-bs-target="#AsideOffcanvasMenu"
          aria-label="Open menu"
        >
          <span />
          <span />
          <span />
        </button>

        <nav className="mates-header-nav d-none d-lg-flex" aria-label="Main">
          {mainNavigation.map((item) => (
            <NavLink key={item.label} item={item} activePath={activePath} />
          ))}
        </nav>

        <div className="mates-header-logo">
          <Link href="/" className="header-logo-link">
            <Image
              src="/logo.png"
              alt="Logo"
              width={150}
              height={45}
              priority
              className="header-logo-img"
            />
          </Link>
        </div>

        <div className="mates-header-right">
          <PincodeInput compact className="mates-header-pincode d-none d-xl-flex" />
          <HeaderActions />
        </div>
      </div>
    </header>
  );
}
