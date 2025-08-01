import React from "react";
import { IconProps } from "@/types/types";


export const ChevronDownIcon: React.FC<IconProps> = (({width = 24, height = 24}: IconProps) => {
  return (
    <svg width={width} height={height} viewBox="0 0 37 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd"
            d="M19.7274 23.5607C19.1416 24.1464 18.1919 24.1464 17.6061 23.5607L10.1061 16.0607C9.5203 15.4749 9.5203 14.5251 10.1061 13.9393C10.6919 13.3536 11.6416 13.3536 12.2274 13.9393L18.6667 20.3787L25.1061 13.9393C25.6919 13.3536 26.6416 13.3536 27.2274 13.9393C27.8132 14.5251 27.8132 15.4749 27.2274 16.0607L19.7274 23.5607Z"
            fill="white" />
    </svg>
  )
})