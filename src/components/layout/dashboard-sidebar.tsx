"use client";

import Link from "next/link";

import {
  LayoutDashboard,
  FileText,
  User,
  LogOut,
  X,
} from "lucide-react";

import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { useAuthStore } from "@/stores/auth-store";

const menus = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Applications",
    href: "/applications",
    icon: FileText,
  },
  {
    label: "Profile",
    href: "/profile",
    icon: User,
  },
];

type Props = {
  mobile?: boolean;
  open?: boolean;
  onClose?: () => void;
};

export default function DashboardSidebar({
  mobile = false,
  open = false,
  onClose,
}: Props) {

  const pathname =
    usePathname();

  const { user } =
    useAuth();

  const logout =
    useAuthStore(
      (state) => state.logout
    );

  function handleLogout() {

    logout();

    localStorage.removeItem(
      "alwihdah-auth"
    );

    window.location.href = "/";
  }

  return (
    <aside
      className={`
      
      ${
        mobile
          ? `fixed left-0 top-0 z-50 h-screen w-[280px] transition-all duration-300
        
          ${
            open
              ? "translate-x-0"
              : "-translate-x-full"
          }
          
          lg:hidden`
          : "hidden lg:flex"
      }
      
      flex-col border-r border-[#DDEFE3] bg-white
      
    `}
    >

      {/* LOGO */}
      <div className="flex h-[78px] items-center justify-between border-b border-[#DDEFE3] px-6">

        <Link
          href="/dashboard"
          className="text-[28px] font-black tracking-[-0.06em] text-[#005F56]"
        >
          Al Wihdah
        </Link>

        {mobile && (
          <button
            onClick={onClose}
          >
            <X className="h-6 w-6 text-[#0F172A]" />
          </button>
        )}

      </div>

      {/* USER */}
      <div className="border-b border-[#DDEFE3] px-6 py-5">

        <p className="text-[11px] uppercase tracking-[0.25em] text-[#94A3B8]">
          Candidate
        </p>

        <h3 className="mt-2 text-[22px] font-black tracking-[-0.05em] text-[#0F172A]">
          {user?.name}
        </h3>

        <p className="mt-1 text-[13px] text-[#64748B]">
          {user?.email}
        </p>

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
                onClick={onClose}
                className={`flex h-[54px] items-center gap-3 rounded-[18px] px-5 text-[13px] font-black transition
                
                ${
                  active
                    ? "bg-[#005F56] text-white"
                    : "text-[#0F172A] hover:bg-[#F1F5F9]"
                }
                
              `}
              >

                <Icon className="h-5 w-5" />

                {item.label}

              </Link>
            );
          })}

        </nav>

      </div>

      {/* LOGOUT */}
      <div className="border-t border-[#DDEFE3] p-4">

        <button
          onClick={handleLogout}
          className="flex h-[54px] w-full items-center justify-center gap-2 rounded-[18px] bg-[#0F172A] text-[13px] font-black text-white"
        >

          <LogOut className="h-4 w-4" />

          Logout

        </button>

      </div>

    </aside>
  );
}