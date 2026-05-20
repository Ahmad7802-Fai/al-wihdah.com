"use client";

import Link from "next/link";

import {
  LayoutDashboard,
  FileText,
  User,
  Home,
  LogOut,
} from "lucide-react";

import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";

const menus = [

  {
    label: "Home",
    href: "/",
    icon: Home,
  },

  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },

  {
    label: "Applications",
    href: "/dashboard/applications",
    icon: FileText,
  },

  {
    label: "Profile",
    href: "/dashboard/profile",
    icon: User,
  },
];

export default function DashboardSidebar() {

  const pathname =
    usePathname();

  const {
    user,
  } = useAuth();

  /*
  |--------------------------------------------------------------------------
  | LOGOUT
  |--------------------------------------------------------------------------
  */

  function logout() {

    localStorage.removeItem(
      "token"
    );

    window.location.href = "/login";
  }

  return (

    <aside
      className="
        fixed left-0 top-0 z-40
        hidden h-screen w-[240px]
        border-r border-[#DDEFE3]
        bg-white
        lg:flex lg:flex-col
      "
    >

      {/* LOGO */}
      <div
        className="
          border-b border-[#DDEFE3]
          px-6 py-5
        "
      >

        <Link
          href="/"
          className="
            text-2xl
            font-black
            tracking-[-0.06em]
            text-[#005F56]
          "
        >
          Al Wihdah
        </Link>

      </div>

      {/* MENU */}
      <div className="flex-1 p-4">

        <nav className="space-y-2">

          {menus.map((item) => {

            const active =
              pathname === item.href;

            const Icon =
              item.icon;

            return (

              <Link
                key={item.href}
                href={item.href}
                className={`
                  flex h-12 items-center gap-3
                  rounded-2xl px-4
                  text-sm font-bold
                  transition

                  ${
                    active

                      ? "bg-[#005F56] text-white"

                      : "text-slate-700 hover:bg-slate-100"
                  }
                `}
              >

                <Icon className="h-4 w-4" />

                {item.label}

              </Link>
            );
          })}

        </nav>

      </div>

      {/* USER */}
      <div
        className="
          border-t border-[#DDEFE3]
          p-4
        "
      >

        <div className="mb-3">

          <p
            className="
              truncate
              text-sm
              font-bold
              text-slate-900
            "
          >
            {user?.name}
          </p>

          <p
            className="
              truncate
              text-xs
              text-slate-400
            "
          >
            Candidate
          </p>

        </div>

        <button
          onClick={logout}
          className="
            flex h-11 w-full items-center
            gap-3 rounded-2xl
            px-4 text-sm font-bold
            text-red-600 transition
            hover:bg-red-50
          "
        >

          <LogOut className="h-4 w-4" />

          Logout

        </button>

      </div>

    </aside>
  );
}