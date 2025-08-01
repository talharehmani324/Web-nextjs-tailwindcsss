import React, { useEffect, useState } from "react"
import { IconProps } from "@/types/types"

export const PlusIcon: React.FC<IconProps> = ({ width, height, theme }: IconProps) => {
  const [fill, setFill] = useState<string>('');
  
    useEffect(() => {
        const newFill = theme === 'dark' ? '#FFFFFF' : '#252F3E';
        setFill(newFill);
      }, [theme]);
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 12H20M12 4V20" stroke={fill} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}