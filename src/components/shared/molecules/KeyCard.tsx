import Image from "next/image"

const KeyCard = ({ ...props }) => {
  return (
    <>
      <div className="flex h-96  w-10/12 flex-col items-center justify-center sm:w-1/2 md:w-1/4">
        <div className="relative h-36  w-36">
          {/*@ts-ignore */}
          <Image src={props.Image} fill alt={props.Title ?? "SVG LOGO "} />
        </div>
        <div className="my-5 flex h-12 w-full items-center justify-center font-bold text-[#2B3E6C]">
          <h2 className="w-4/5 text-center text-sm lg:text-base">
            {props.Title}
          </h2>
        </div>
        <p className="text-center text-xs lg:text-sm">{props.Description}</p>
      </div>
    </>
  )
}

export default KeyCard
