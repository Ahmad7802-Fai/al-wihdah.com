"use client";

import Link from "next/link";

import {
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import { usePathname } from "next/navigation";

import { useAuth } from "@/hooks/use-auth";

import { useAuthStore } from "@/stores/auth-store";

/* =========================================================
   MENU
========================================================= */

const menus = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "Jobs",
    href: "/jobs",
  },
  {
    label: "Countries",
    href: "/countries",
  },
  {
    label: "About",
    href: "/about",
  },
];

/* =========================================================
   COMPONENT
========================================================= */

export default function Navbar() {

  const pathname =
    usePathname();

  const {
    token,
    user,
    hydrated,
  } = useAuth();

  const logout =
    useAuthStore(
      (state) => state.logout
    );

  const [open, setOpen] =
    useState(false);

  const [scrolled, setScrolled] =
    useState(false);

  /*
  |--------------------------------------------------------------------------
  | ACTIVE MENU
  |--------------------------------------------------------------------------
  */

  function isActive(path: string) {

    if (path === "/") {
      return pathname === "/";
    }

    return pathname.startsWith(path);
  }

  /*
  |--------------------------------------------------------------------------
  | LOGOUT
  |--------------------------------------------------------------------------
  */

  function handleLogout() {

    logout();

    localStorage.removeItem(
      "alwihdah-auth"
    );

    window.location.href = "/";
  }

  /*
  |--------------------------------------------------------------------------
  | CLOSE MENU
  |--------------------------------------------------------------------------
  */

  useEffect(() => {

    setOpen(false);

  }, [pathname]);

  /*
  |--------------------------------------------------------------------------
  | SCROLL
  |--------------------------------------------------------------------------
  */

  useEffect(() => {

    function handleScroll() {

      setScrolled(
        window.scrollY > 10
      );
    }

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );

  }, []);

  /*
  |--------------------------------------------------------------------------
  | WAIT HYDRATE
  |--------------------------------------------------------------------------
  */

  if (!hydrated) {
    return null;
  }

  return (

    <header
      className={`
        fixed inset-x-0 top-0
        z-50

        transition-all duration-300

        ${
          scrolled

            ? `
              border-b border-white/10
              bg-[#005F56]/88
              backdrop-blur-2xl
              shadow-[0_10px_40px_rgba(0,0,0,0.12)]
            `

            : `
              bg-transparent
            `
        }
      `}
    >

      {/* CONTAINER */}
      <div
        className="
          mx-auto

          flex h-[74px]
          items-center
          justify-between

          max-w-7xl

          px-4

          lg:h-[82px]
          lg:px-8
        "
      >

        {/* LOGO */}
        <Link
          href="/"
          className="
            group
            relative
          "
        >

          <h1
            className="
              text-[28px]
              font-black

              tracking-[-0.07em]

              text-white
            "
          >
            Al Wihdah
          </h1>

          <div
            className="
              absolute
              -bottom-1
              left-0

              h-[2px]
              w-0

              bg-[#35C979]

              transition-all

              group-hover:w-full
            "
          />

        </Link>

        {/* DESKTOP MENU */}
        <nav
          className="
            hidden
            items-center
            gap-2

            rounded-full

            border border-white/10

            bg-white/5

            p-2

            backdrop-blur-xl

            lg:flex
          "
        >

          {menus.map((item) => {

            const active =
              isActive(item.href);

            return (

              <Link
                key={item.label}
                href={item.href}
                className={`
                  relative

                  flex h-[42px]
                  items-center
                  justify-center

                  rounded-full

                  px-5

                  text-[12px]
                  font-black

                  transition-all

                  ${
                    active

                      ? `
                        bg-white
                        text-[#005F56]
                        shadow-[0_8px_20px_rgba(255,255,255,0.15)]
                      `

                      : `
                        text-white/70
                        hover:bg-white/10
                        hover:text-white
                      `
                  }
                `}
              >

                {item.label}

              </Link>

            );
          })}

        </nav>

        {/* RIGHT */}
        <div
          className="
            hidden
            items-center
            gap-2

            lg:flex
          "
        >

          {!token && (
            <>

              <Link
                href="/login"
                className="
                  flex h-[44px]
                  items-center
                  justify-center

                  rounded-full

                  border border-white/10

                  bg-white/5

                  px-5

                  text-[12px]
                  font-black

                  text-white

                  backdrop-blur-xl

                  transition

                  hover:bg-white/10
                "
              >
                Login
              </Link>

              <Link
                href="/register"
                className="
                  group

                  flex h-[44px]
                  items-center
                  justify-center
                  gap-2

                  rounded-full

                  bg-white

                  px-5

                  text-[12px]
                  font-black

                  text-[#005F56]

                  transition

                  hover:scale-[1.03]
                "
              >

                Register

                <ArrowUpRight
                  className="
                    h-4 w-4

                    transition

                    group-hover:translate-x-[2px]
                    group-hover:-translate-y-[2px]
                  "
                />

              </Link>

            </>
          )}

          {token && (
            <>

              <Link
                href="/dashboard"
                className="
                  flex h-[44px]
                  items-center

                  rounded-full

                  border border-white/10

                  bg-white/5

                  px-5

                  text-[12px]
                  font-black

                  text-white

                  backdrop-blur-xl
                "
              >
                {user?.name || "Dashboard"}
              </Link>

              <button
                onClick={handleLogout}
                className="
                  flex h-[44px]
                  items-center
                  justify-center

                  rounded-full

                  bg-white

                  px-5

                  text-[12px]
                  font-black

                  text-[#005F56]
                "
              >
                Logout
              </button>

            </>
          )}

        </div>

        {/* MOBILE BUTTON */}
        <button
          onClick={() =>
            setOpen(!open)
          }
          className="
            flex h-[44px]
            w-[44px]

            items-center
            justify-center

            rounded-full

            border border-white/10

            bg-white/10

            text-white

            backdrop-blur-xl

            lg:hidden
          "
        >

          {open ? (
            <X size={18} />
          ) : (
            <Menu size={18} />
          )}

        </button>

      </div>

      {/* MOBILE MENU */}
      {open && (

        <div
          className="
            border-t border-white/10

            bg-[#005F56]/96

            px-4
            pb-5
            pt-4

            backdrop-blur-2xl

            lg:hidden
          "
        >

          {/* MENUS */}
          <div className="space-y-2">

            {menus.map((item) => {

              const active =
                isActive(item.href);

              return (

                <Link
                  key={item.label}
                  href={item.href}
                  className={`
                    flex h-[50px]
                    items-center

                    rounded-[18px]

                    px-4

                    text-[13px]
                    font-black

                    transition-all

                    ${
                      active

                        ? `
                          bg-white
                          text-[#005F56]
                        `

                        : `
                          bg-white/5
                          text-white/75
                        `
                    }
                  `}
                >

                  {item.label}

                </Link>

              );
            })}

          </div>

          {/* AUTH */}
          <div
            className="
              mt-4
              border-t border-white/10
              pt-4
            "
          >

            {!token && (

              <div className="grid grid-cols-2 gap-2">

                <Link
                  href="/login"
                  className="
                    flex h-[46px]
                    items-center
                    justify-center

                    rounded-full

                    border border-white/10

                    bg-white/5

                    text-[12px]
                    font-black

                    text-white
                  "
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className="
                    flex h-[46px]
                    items-center
                    justify-center

                    rounded-full

                    bg-white

                    text-[12px]
                    font-black

                    text-[#005F56]
                  "
                >
                  Register
                </Link>

              </div>

            )}

            {token && (

              <div className="space-y-2">

                <Link
                  href="/dashboard"
                  className="
                    flex h-[48px]
                    items-center

                    rounded-[18px]

                    border border-white/10

                    bg-white/5

                    px-4

                    text-[12px]
                    font-black

                    text-white
                  "
                >
                  {user?.name || "Dashboard"}
                </Link>

                <button
                  onClick={handleLogout}
                  className="
                    flex h-[48px]
                    w-full

                    items-center
                    justify-center

                    rounded-full

                    bg-white

                    text-[12px]
                    font-black

                    text-[#005F56]
                  "
                >
                  Logout
                </button>

              </div>

            )}

          </div>

        </div>

      )}

    </header>
  );
}