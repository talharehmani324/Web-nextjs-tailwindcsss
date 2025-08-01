import { AWS } from "@/components/icons/sidebar/aws-icon"
import { Azure } from "@/components/icons/sidebar/azure-icon"
import { GCP } from "@/components/icons/sidebar/gcp-icon"
import { useTheme as useNextTheme } from "next-themes"

import { BiTimeFive } from "react-icons/bi"

enum typeCloud {
  aws = "aws",
  azure = "azure",
  gcp = "gcp",
}

const CloudProvider = ({ ...props }) => {
  const types: { aws: string; azure: string; gcp: string } = {
    aws: "Amazon Web Service",
    azure: "Microsoft Azure",
    gcp: "Google Cloud Platform",
  }
  const name: string = types[props.Type.toLowerCase() as typeCloud]
  const { resolvedTheme } = useNextTheme()

  return (
    <div className="relative flex h-auto w-10/12  items-center gap-3 rounded border border-[#959595] p-5">
      {props.Type.toLowerCase() === "aws" && (
        <>
          <AWS width="30px" height="30px" theme={resolvedTheme} />
        </>
      )}

      {props.Type.toLowerCase() === "azure" && (
        <>
          <Azure width="30px" height="30px" theme={resolvedTheme} />
        </>
      )}

      {props.Type.toLowerCase() === "gcp" && (
        <>
          <GCP width="30px" height="30px" theme={resolvedTheme} />
        </>
      )}
      <p className="text-sm text-[#2B3E6C]">
        {name} (
        <b
          className={`text-red-600`}
          style={{
            color: props.isConnected ? "#28a16c" : "#c20e53",
          }}
        >
          {props.isConnected ? "Connected" : "Disconnected"}
        </b>
        )
      </p>

      <p className="absolute right-5  hidden items-center justify-center gap-2 text-xs md:flex">
        Created At : {props.Date as string}
        <BiTimeFive style={{ color: "#2B3E6C", fontSize: "1rem" }} />
      </p>
    </div>
  )
}
export default CloudProvider
