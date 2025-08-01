import React, { useEffect, useState } from "react"
import { IconProps } from "@/types/types"

export const ChevronDownIcon: React.FC<IconProps> = ({ width, height, theme }: IconProps) => {
    const [fill, setFill] = useState<string>('');

    useEffect(() => {
        const newFill = theme === 'dark' ? '#FFFFFF' : '#252F3E';
        setFill(newFill);
    }, [theme]);
    return (
        <svg width={width} height={height} viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" fill="#ffffff" stroke="#ffffff">
            <g id="SVGRepo_bgCarrier" strokeWidth="0" />
            <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round" />
            <g id="SVGRepo_iconCarrier">
                <path d="M10 14a.997.997 0 01-.707-.293l-5-5a.999.999 0 111.414-1.414L10 11.586l4.293-4.293a.999.999 0 111.414 1.414l-5 5A.997.997 0 0110 14z" fill={fill} />
            </g>
        </svg>
    )
}