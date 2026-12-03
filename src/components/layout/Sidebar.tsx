import { NavLink } from "react-router-dom";
import {
  ArrowLeftRight,
  BarChart3,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Tags,
  Wallet,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NAV_ITEMS } from "@/lib/constants";

const NAV_ICONS = {
  "/": LayoutDashboard,
  "/transactions": ArrowLeftRight,
  "/reports": BarChart3,
  "/categories": Tags,
  "/settings": Settings,
} as const;

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const renderNavLinks = (isCompact: boolean) => (
    <nav aria-label="Navigasi utama" className="flex-1 space-y-1 px-3 py-4">
      {NAV_ITEMS.map((item) => {
        const Icon = NAV_ICONS[item.path];
        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            onClick={onCloseMobile}
            title={isCompact ? item.label : undefined}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-[#EFF6FF] text-[#2563EB]"
                  : "text-[#334155] hover:bg-[#F1F5F9] hover:text-[#172B4D]",
                isCompact && "justify-center px-2",
              )
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            {!isCompact ? <span>{item.label}</span> : null}
          </NavLink>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen ? (
        <div
          className="fixed inset-0 z-40 bg-[#172B4D]/40 md:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      ) : null}

      {/* Mobile Navigation Drawer */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[240px] flex-col border-r border-[#E2E8F0] bg-white transition-transform duration-200 md:hidden",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-[#E2E8F0] px-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#2563EB] text-white">
              <Wallet className="h-4 w-4" />
            </div>
            <span className="font-display text-base font-bold tracking-tight text-[#172B4D]">
              Finora
            </span>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Tutup menu navigasi"
            className="rounded-md p-1.5 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#172B4D]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {renderNavLinks(false)}
        <div className="border-t border-[#E2E8F0] px-4 py-3 text-xs text-[#64748B]">
          Demo Workspace
        </div>
      </aside>

      {/* Tablet & Desktop Sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 flex-col border-r border-[#E2E8F0] bg-white transition-all duration-200 md:flex",
          collapsed ? "w-[68px]" : "w-[240px]",
        )}
      >
        <div
          className={cn(
            "flex h-14 items-center border-b border-[#E2E8F0] px-4",
            collapsed ? "justify-center px-2" : "justify-between",
          )}
        >
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#2563EB] text-white">
              <Wallet className="h-4 w-4" />
            </div>
            {!collapsed ? (
              <span className="font-display text-base font-bold tracking-tight text-[#172B4D]">
                Finora
              </span>
            ) : null}
          </div>
          {!collapsed ? (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Ciutkan sidebar"
              className="hidden rounded-md p-1.5 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#172B4D] md:inline-flex lg:hidden"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        {collapsed ? (
          <div className="flex justify-center border-b border-[#E2E8F0] py-2 lg:hidden">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Buka sidebar"
              className="rounded-md p-1.5 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#172B4D]"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          </div>
        ) : null}

        {renderNavLinks(collapsed)}

        <div
          className={cn(
            "border-t border-[#E2E8F0] px-4 py-3 text-xs text-[#64748B]",
            collapsed && "text-center px-2",
          )}
        >
          {collapsed ? "Demo" : "Finora Demo Workspace"}
        </div>
      </aside>
    </>
  );
}
