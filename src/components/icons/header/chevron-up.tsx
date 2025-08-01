import React from "react";
import { IconProps } from "@/types/types";


export const ChevronUpIcon: React.FC<IconProps> = (({width = 24, height = 24}: IconProps) => {
  return (
    <svg width={width} height={height} viewBox="0 0 37 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd"
            d="M17.6061 12.4393C18.1919 11.8536 19.1416 11.8536 19.7274 12.4393L27.2274 19.9393C27.8132 20.5251 27.8132 21.4749 27.2274 22.0607C26.6416 22.6464 25.6919 22.6464 25.1061 22.0607L18.6667 15.6213L12.2274 22.0607C11.6416 22.6464 10.6919 22.6464 10.1061 22.0607C9.5203 21.4749 9.5203 20.5251 10.1061 19.9393L17.6061 12.4393Z"
            fill="white" />
    </svg>
  )
})