"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Box } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import LogoutIcon from "@mui/icons-material/Logout";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import StorefrontOutlinedIcon from "@mui/icons-material/StorefrontOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import ContactSupportOutlinedIcon from "@mui/icons-material/ContactSupportOutlined";
import { useAppSelector } from "@/store/store";


const menuItems = [
  { name: "Home", href: "/", Icon: HomeOutlinedIcon },
  { name: "Shop", href: "/shop", Icon: StorefrontOutlinedIcon },
  { name: "About", href: "/about", Icon: InfoOutlinedIcon },
  { name: "Contact", href: "/contact", Icon: ContactSupportOutlinedIcon },
];

function subscribeToAuth(callback: () => void) {
  window.addEventListener("authChange", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("authChange", callback);
    window.removeEventListener("storage", callback);
  };
}

function getAuthSnapshot() {
  return !!localStorage.getItem("currentUser");
}

function getServerAuthSnapshot() {
  return false;
}

export default function Navbar() {
  const pathname = usePathname();
  return <NavbarContent key={pathname} pathname={pathname} />;
}

function NavbarContent({ pathname }: { pathname: string }) {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const accountRef = useRef<HTMLElement>(null);
  const userSignedIn = useSyncExternalStore(subscribeToAuth, getAuthSnapshot, getServerAuthSnapshot);

  useEffect(() => {
    if (!isAccountOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setIsAccountOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);    };
  }, [isAccountOpen]);

  const cartCount = useAppSelector((state) =>
    Object.values(state.cart.items).reduce((sum, qty) => sum + qty, 0),
  );

  const logout = () => {
    localStorage.removeItem("currentUser");
    window.dispatchEvent(new Event("authChange"));
    setIsAccountOpen(false);
    setIsMenuOpen(false);
    router.replace("/signin");
  };

  return (
    <Box
      component="nav"
      className="relative z-50 mx-auto mt-3 flex w-[95%] max-w-350 items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-[0_0_10px_#c1c1c1] sm:px-6"
    >
      <Link href="/" className="flex shrink-0 cursor-pointer items-center gap-2.5">
        <Image src="/assets/pictures/shop-mark.svg" alt="SHOP logo" width={40} height={40} priority />
        <span className="text-xl font-extrabold tracking-[0.16em] text-slate-900">SHOP</span>
      </Link>

      <ul className="hidden items-center gap-2 md:flex">
        {menuItems.map(({ name, href, Icon }) => {
          const active = href === pathname;
          return (
            <li key={href}>
              <Link
                href={href}
                className={`flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-sm transition-colors ${active ? "bg-blue-50 font-semibold text-blue-600" : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"}`}
              >
                <Icon fontSize="small" />
                {name}
              </Link>
            </li>
          );
        })}
      </ul>

      <section className="flex items-center gap-3 text-gray-600">
        {userSignedIn ? (
          <section ref={accountRef} className="relative">
            <button
              type="button"
              onClick={() => setIsAccountOpen((open) => !open)}
              className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gray-200 transition duration-200 hover:scale-105 hover:bg-gray-50 active:scale-95 ${isAccountOpen ? "border-blue-200 bg-blue-50 text-blue-600" : ""}`}
            >
              <PersonOutlineOutlinedIcon />
            </button>
            {isAccountOpen && (
              <section className="absolute right-0 top-full mt-2 w-44 rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
                <p className="px-3 py-2 text-xs font-medium text-gray-400">My account</p>
                <button
                  type="button"
                  onClick={logout}
                  className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition duration-200 hover:translate-x-1 hover:bg-red-50 hover:text-red-600 active:scale-[0.98]"
                >
                  <LogoutIcon fontSize="small" />
                  Log out
                </button>
              </section>
            )}
          </section>
        ) : (
          <section className="hidden items-center gap-2 text-sm sm:flex">
            <Link href="/signin" className="cursor-pointer rounded-lg px-3 py-2 hover:text-blue-600">Sign in</Link>
            <Link href="/signup" className="cursor-pointer rounded-lg bg-blue-600 px-3 py-2 font-medium text-white hover:bg-blue-700">Sign up</Link>
          </section>
        )}

        <Link href="/cart" className="relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition hover:bg-blue-50">
          <ShoppingCartOutlinedIcon className="text-blue-600" />
          <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-semibold text-white">
            {cartCount}
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gray-200 transition duration-200 hover:scale-105 hover:bg-gray-50 active:scale-95 md:hidden"
        >
          {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </section>

      {isMenuOpen && (
        <>
          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            className="fixed inset-0 z-40 cursor-pointer bg-black/40 md:hidden"
          />
          <section className="absolute right-0 top-[calc(100%+0.75rem)] z-50 w-72 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl md:hidden">
            <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-gray-400">Navigation</p>
            <ul className="space-y-1">
              {menuItems.map(({ name, href, Icon }) => {
                const active = href === pathname;
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${active ? "bg-blue-50 font-semibold text-blue-600" : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"}`}
                    >
                      <Icon fontSize="small" />
                      {name}
                    </Link>
                  </li>
                );
              })}
            </ul>
            {userSignedIn ? (
              <button type="button" onClick={logout} className="mt-3 flex w-full cursor-pointer items-center gap-3 rounded-xl border-t border-gray-100 px-3 py-3 text-sm text-red-600 transition duration-200 hover:translate-x-1 hover:bg-red-50 active:scale-[0.98]">
                <LogoutIcon fontSize="small" /> Log out
              </button>
            ) : (
              <section className="mt-3 grid grid-cols-2 gap-2 border-t border-gray-100 pt-3">
                <Link href="/signin" onClick={() => setIsMenuOpen(false)} className="cursor-pointer rounded-lg border border-gray-200 px-3 py-2 text-center text-sm text-gray-700">Sign in</Link>
                <Link href="/signup" onClick={() => setIsMenuOpen(false)} className="cursor-pointer rounded-lg bg-blue-600 px-3 py-2 text-center text-sm text-white">Sign up</Link>
              </section>
            )}
          </section>
        </>
      )}
    </Box>
  );
}
