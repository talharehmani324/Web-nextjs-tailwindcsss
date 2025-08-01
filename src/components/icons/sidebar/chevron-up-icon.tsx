import React from "react"
import { IconProps } from "@/types/types"

export const ChevronUpIcon = ({ width, height, ...rest }: IconProps) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width || 24}
      height={height || 24}
      viewBox="0 0 24 24"
      {...rest}
    >
      <path
        className="fill-default-400"
        d="m6.293 13.293 1.414 1.414L12 10.414l4.293 4.293 1.414-1.414L12 7.586z"
      ></path>
    </svg>
  )
}
