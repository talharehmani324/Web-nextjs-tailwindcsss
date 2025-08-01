import React from "react"
import { Sidebar } from "./sidebar.styles"
import { Logo } from "./logo"

import { SettingsIcon } from "@/components/icons/sidebar/settings-icon"
import { CollapseItems } from "./CollapseItems"
import { SidebarItem } from "./SidebarItem"
import { SidebarMenu } from "./SidebarMenu"
import { useSidebarContext } from "@/components/layout/layout-context"
import { ChangeLogIcon } from "@/components/icons/sidebar/changelog-icon"
import { usePathname } from "next/navigation"
import { useTheme as useNextTheme } from "next-themes"
import { AWS } from "@/components/icons/sidebar/aws-icon"
import { Azure } from "@/components/icons/sidebar/azure-icon"
import { GCP } from "@/components/icons/sidebar/gcp-icon"
import { HomeIcon } from "@/components/icons/sidebar/home-icon"

export const SidebarWrapper = () => {
  const pathname = usePathname()
  const { collapsed, setCollapsed } = useSidebarContext()
  const { resolvedTheme } = useNextTheme()

  return (
    <aside className="sticky top-0 z-[202] h-screen">
      {collapsed ? (
        <div className={Sidebar.Overlay()} onClick={setCollapsed} />
      ) : null}
      <div
        className={Sidebar({
          collapsed: collapsed,
        })}
      >
        <div className={Sidebar.Header()}>
          <Logo width={40} height={40} theme={resolvedTheme} />
          <h3 className={"text-2xl font-bold uppercase"}>Inariam</h3>
        </div>
        <div className="flex h-full flex-col justify-between">
          <div className={Sidebar.Body()}>
            <SidebarItem
              title="Home"
              icon={<HomeIcon />}
              isActive={pathname === "/"}
              href="/"
            />
            <SidebarMenu title="Providers">
              <CollapseItems
                icon={<AWS width="24px" height="24px" theme={resolvedTheme} />}
                items={["Users"]}
                title="AWS"
              />

              <CollapseItems
                icon={
                  <Azure width="24px" height="24px" theme={resolvedTheme} />
                }
                items={["Users"]}
                title="Azure"
              />

              <CollapseItems
                icon={<GCP width="24px" height="24px" theme={resolvedTheme} />}
                items={["Users"]}
                title="GCP"
              />
            </SidebarMenu>

            <SidebarMenu title="General">
              <SidebarItem
                isActive={pathname === "/settings"}
                title="Settings"
                icon={<SettingsIcon />}
              />
            </SidebarMenu>

            <SidebarMenu title="Updates">
              <SidebarItem
                isActive={pathname === "/changelog"}
                title="Changelog"
                icon={<ChangeLogIcon />}
              />
            </SidebarMenu>
          </div>
        </div>
      </div>
    </aside>
  )
}
