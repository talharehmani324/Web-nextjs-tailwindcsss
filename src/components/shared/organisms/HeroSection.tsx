"use client"
import Image from "next/image"
import svg from "./../../../../public/cloud.svg"
import { BiLinkExternal } from "react-icons/bi"
import { Button } from "@nextui-org/button"
import { useTheme as useNextTheme } from "next-themes"
import { AWS } from "@/components/icons/sidebar/aws-icon"
import { GCP } from "@/components/icons/sidebar/gcp-icon"

const HeroSection = ({ ...props }) => {
  const { resolvedTheme } = useNextTheme()
  return (
    <main className="m-auto  flex h-auto w-full   max-w-6xl flex-col-reverse items-center justify-center lg:h-[90vh] lg:flex-row">
      <aside className="flex h-auto w-full flex-col justify-center  gap-3 pl-6 lg:h-full lg:w-2/3  ">
        <h1 className="quick  w-10/12 text-2xl font-bold text-[#2B3E6C] lg:w-4/5 lg:text-4xl">
          Single Powerful Dashboard to control multiple instances through one
          single Platform
        </h1>
        <p className="quick w-10/12 py-5 text-xs text-[#333] lg:w-4/5 lg:text-sm">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>

        <div className="h-auto w-10/12 lg:w-4/5 ">
          <Button
            color="primary"
            variant="bordered"
            className="border-[#2B3E6C] px-10 text-[#2B3E6C]"
          >
            Try It Out
            <BiLinkExternal />
          </Button>
        </div>

        <div className="flex h-auto w-10/12 justify-start gap-5 py-5 lg:w-4/5 ">
          <AWS width="24px" height="24px" theme={resolvedTheme} />
          <GCP width="24px" height="24px" theme={resolvedTheme} />
          <AWS width="24px" height="24px" theme={resolvedTheme} />
        </div>
      </aside>

      <aside className=" flex h-auto w-full  items-center justify-center lg:relative lg:h-full lg:w-1/3">
        <div className="right-0 m-auto flex h-72 w-72  flex-col  items-center  lg:absolute lg:h-96  lg:w-96">
          {/*@ts-ignore */}
          <Image
            src={svg.src}
            objectFit="fill"
            width={400}
            height={400}
            alt={"SVG IMAGE"}
          />
        </div>
      </aside>
    </main>
  )
}

export default HeroSection
