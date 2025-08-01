import Pcp from "./../../../../public/pcp.png"
import Image from "next/image"
import { Title } from "./../atoms"

const Partners = ({ ...props }) => {
  return (
    <section className="m-auto h-auto w-full max-w-6xl py-10">
      <Title>Our Partners</Title>

      <div className="flex h-auto w-full flex-wrap items-center justify-center gap-10">
        <div className="relative h-44 w-44">
          {/*@ts-ignore */}
          <Image src={Pcp.src} fill alt={"Pcp Consulting Partner's Logo"} />
        </div>
        <div className="relative h-44 w-44">
          {/*@ts-ignore */}
          <Image src={Pcp.src} fill alt={"Pcp Consulting Partner's Logo"} />
        </div>
        <div className="relative h-44 w-44">
          {/*@ts-ignore */}
          <Image src={Pcp.src} fill alt={"Pcp Consulting Partner's Logo"} />
        </div>
        <div className="relative h-44 w-44">
          {/*@ts-ignore */}
          <Image src={Pcp.src} fill alt={"Pcp Consulting Partner's Logo"} />
        </div>
      </div>
    </section>
  )
}

export default Partners
