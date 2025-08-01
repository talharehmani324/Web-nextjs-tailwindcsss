"use client"
import Link from "next/link"
import { useState } from "react"
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
} from "@nextui-org/navbar"
import { Input } from "@nextui-org/input"
import Image from "next/image"
import Inariam from "../../../../public/inariam2.svg"
import { FiSearch } from "react-icons/fi"
import { TfiDashboard } from "react-icons/tfi"
import { MdOutlinePolicy } from "react-icons/md"
import { NotificationBell } from "."
import { RiFunctionLine } from "react-icons/ri"

import { AiOutlineGroup, AiOutlineUserSwitch } from "react-icons/ai"
import { DropUser } from "../organisms"
import { AdminMenuRoutes, AdminMenuTile, Routes } from "@/constants/routes"

const AdminMenu = ({ ...props }) => {
  const menuItems: AdminMenuTile[] = AdminMenuRoutes
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const renderMenuToggleOnSmallDevices = () => {
    return (
      <>
        <NavbarContent className="sm:hidden" justify="start">
          <NavbarMenuToggle
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="text-white"
          />
        </NavbarContent>
        <NavbarContent className="sm:hidden" justify="center">
          <NavbarBrand className="gap-3 ">
            <Link href={"/dashboard"}>
              <div className="relative flex  h-10 w-10 items-center  justify-center">
                <Image src={Inariam} alt={"Inariam Logo"} fill />
              </div>
            </Link>
          </NavbarBrand>
        </NavbarContent>
      </>
    )
  }

  const renderMenuItems = () => {
    return (
      <NavbarContent className="hidden gap-4 sm:flex " justify="center">
        <NavbarBrand className="gap-3 px-7 ">
          <Link href={Routes.Dashboard}>
            <div className="relative flex  h-10 w-10 items-center  justify-center">
              <Image src={Inariam} alt={"Inariam Logo"} fill />
            </div>
          </Link>
        </NavbarBrand>
        <NavbarItem isActive>
          <Link
            color="foreground"
            href={Routes.Dashboard}
            aria-current="page"
            className="flex items-center justify-center gap-2 text-xs text-white"
          >
            <TfiDashboard style={{ color: "#ffffff", fontSize: "1.5rem" }} />
            Home
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link
            color="foreground"
            href={Routes.Policies}
            className="quick flex items-center justify-center gap-2 text-xs text-white"
          >
            <MdOutlinePolicy style={{ color: "#ffffff", fontSize: "1.5rem" }} />
            Manage Policies
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link
            color="foreground"
            href={Routes.Roles}
            className="quick flex items-center justify-center gap-2 text-xs text-white"
          >
            <RiFunctionLine style={{ color: "#ffffff", fontSize: "1.5rem" }} />
            Manage Roles
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link
            color="foreground"
            href={Routes.Groups}
            className="flex items-center justify-center gap-2 text-xs text-white"
          >
            <AiOutlineGroup style={{ color: "#ffffff", fontSize: "1.5rem" }} />
            Manage Groups
          </Link>
        </NavbarItem>
        <NavbarItem>
          <Link
            color="foreground"
            href={Routes.Users}
            className="flex items-center justify-center gap-2 text-xs text-white"
          >
            <AiOutlineUserSwitch
              style={{ color: "#ffffff", fontSize: "1.5rem" }}
            />
            Manage Users
          </Link>
        </NavbarItem>
      </NavbarContent>
    )
  }

  const renderSearchAndDropdownSection = () => {
    return (
      <NavbarContent justify="end">
        <NavbarItem>
          <Input
            classNames={{
              base: "max-w-full sm:max-w-[15rem] h-10 hidden lg:block",
              mainWrapper: "h-full",
              input: "text-small",
              inputWrapper:
                "h-full font-normal text-default-500 bg-default-400/20 dark:bg-default-500/20",
            }}
            placeholder="Type to search..."
            size="sm"
            startContent={<FiSearch size={18} />}
            type="search"
          />
        </NavbarItem>
        <NavbarItem>
          <NotificationBell Counter={props.Counter} />
        </NavbarItem>
        <NavbarItem>
          <div className="flex h-full cursor-pointer items-center justify-center">
            <DropUser />
          </div>
        </NavbarItem>
      </NavbarContent>
    )
  }

  return (
    <div className="nv h-auto w-full">
      <Navbar
        isBordered
        isMenuOpen={isMenuOpen}
        onMenuOpenChange={setIsMenuOpen}
      >
        {renderMenuToggleOnSmallDevices()}
        {renderMenuItems()}
        {renderSearchAndDropdownSection()}
        <NavbarMenu className="!bg-none">
          {menuItems.map((item, index) => (
            <NavbarMenuItem key={`${item}-${index}`}>
              <Link className="w-full" href={item.to}>
                {item.title}
              </Link>
            </NavbarMenuItem>
          ))}
        </NavbarMenu>
      </Navbar>
    </div>
  )
}

export default AdminMenu
