"use client"
import React from "react"
import { Image } from "@nextui-org/react"
import { IconProps } from "@/types/types"

export const Logo = ({ width, height, theme }: IconProps) => {
  return (
    <Image
      width={width}
      height={height}
      alt="Inariam"
      src={theme === "dark" ? "/inariam2.svg" : "/inariam.svg"}
    />
  )
}
