import React from "react"
import { IconProps } from "@/types/types"

export const CloseIcon: React.FC<IconProps> = (({width = 24, height = 24}: IconProps) => {
  return (
    <svg width={width} height={height} viewBox="0 0 37 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path fillRule="evenodd" clipRule="evenodd"
            d="M6.58101 5.92488C7.46297 5.04689 8.89272 5.04707 9.77446 5.92527L18.6084 14.7179L27.4535 5.90929C28.3349 5.0308 29.7647 5.03016 30.6469 5.90785C31.5292 6.78554 31.5298 8.20921 30.6484 9.0877L21.8014 17.8982L30.7582 26.9118C31.64 27.79 31.6398 29.2136 30.7578 30.0916C29.8759 30.9696 28.4461 30.9694 27.5644 30.0912L18.6094 21.0795L9.84963 30.0229C8.96818 30.9014 7.53843 30.902 6.65618 30.0243C5.77394 29.1466 5.77329 27.7229 6.65474 26.8445L15.4164 17.8992L6.58062 9.10472C5.69888 8.22653 5.69906 6.80286 6.58101 5.92488Z"
            fill="white" />
    </svg>
  )
})