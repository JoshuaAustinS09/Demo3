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
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-[#262830] text-[#F8FAFC]"
                  : "text-[#9CA3AF] hover:bg-[#262830]/60 hover:text-[#F8FAFC]",
                isCompact && "justify-center px-2",
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={cn(
                    "h-4 w-4 shrink-0",
                    isActive ? "text-[#7B78FF]" : "text-[#6B7280]",
                  )}
                />
                {!isCompact ? <span>{item.label}</span> : null}
              </>
            )}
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
          className="fixed inset-0 z-40 bg-black/65 md:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      ) : null}

      {/* Mobile Navigation Drawer */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[240px] flex-col border-r border-[#2E3038] bg-[#18191D] transition-transform duration-200 md:hidden",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-14 items-center justify-between border-b border-[#2E3038] px-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#7B78FF] text-white">
              <Wallet className="h-4 w-4" />
            </div>
            <span className="font-display text-base font-bold tracking-tight text-[#F8FAFC]">
              Finora
            </span>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Tutup menu navigasi"
            className="rounded-md p-1.5 text-[#9CA3AF] hover:bg-[#262830] hover:text-[#F8FAFC]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {renderNavLinks(false)}
        <div className="border-t border-[#2E3038] px-4 py-3 text-xs text-[#6B7280]">
          Finora Demo Workspace
        </div>
      </aside>

      {/* Tablet & Desktop Sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 flex-col border-r border-[#2E3038] bg-[#18191D] transition-all duration-200 md:flex",
          collapsed ? "w-[68px]" : "w-[240px]",
        )}
      >
        <div
          className={cn(
            "flex h-14 items-center border-b border-[#2E3038] px-4",
            collapsed ? "justify-center px-2" : "justify-between",
          )}
        >
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7B78FF] text-white">
              <Wallet className="h-4 w-4" />
            </div>
            {!collapsed ? (
              <span className="font-display text-base font-bold tracking-tight text-[#F8FAFC]">
                Finora
              </span>
            ) : null}
          </div>
          {!collapsed ? (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Ciutkan sidebar"
              className="hidden rounded-md p-1.5 text-[#9CA3AF] hover:bg-[#262830] hover:text-[#F8FAFC] md:inline-flex lg:hidden"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        {collapsed ? (
          <div className="flex justify-center border-b border-[#2E3038] py-2 lg:hidden">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Buka sidebar"
              className="rounded-md p-1.5 text-[#9CA3AF] hover:bg-[#262830] hover:text-[#F8FAFC]"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          </div>
        ) : null}

        {renderNavLinks(collapsed)}

        <div
          className={cn(
            "border-t border-[#2E3038] px-4 py-3 text-xs text-[#6B7280]",
            collapsed && "px-2 text-center",
          )}
        >
          {collapsed ? "Demo" : "Finora Demo Workspace"}
        </div>
      </aside>
    </>
  );
}
