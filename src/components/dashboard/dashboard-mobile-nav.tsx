// components/dashboard/dashboard-mobile-nav.tsx

"use client";

import Link from "next/link";

import {
  LayoutDashboard,
  FileText,
  User,
  Home,
} from "lucide-react";

import { usePathname } from "next/navigation";

const MENUS = [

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
    label: "Apply",
    href: "/dashboard/applications",
    icon: FileText,
  },

  {
    label: "Profile",
    href: "/dashboard/profile",
    icon: User,
  },
];

export default function DashboardMobileNav() {

  const pathname =
    usePathname();

  return (
    <nav
      className="
        fixed
        bottom-0
        left-0
        right-0
        z-50
        border-t border-[#DDEFE3]
        bg-white/95
        backdrop-blur
        lg:hidden
      "
    >

      <div className="grid grid-cols-4">

        {MENUS.map((item) => {

          const active =
            pathname === item.href;

          const Icon =
            item.icon;

          return (

            <Link
              key={item.href}
              href={item.href}
              className={`
                flex
                flex-col
                items-center
                justify-center
                gap-1
                py-3
                text-[10px]
                font-black
                transition

                ${
                  active
                    ? "text-[#005F56]"
                    : "text-slate-400"
                }
              `}
            >

              <Icon className="h-5 w-5" />

              {item.label}

            </Link>
          );
        })}

      </div>

    </nav>
  );
}