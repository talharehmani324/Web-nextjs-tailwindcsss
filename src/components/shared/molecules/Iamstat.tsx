import { Button } from "@nextui-org/button"
import { BsArrowRight } from "react-icons/bs"
import Link from "next/link"

const Iamstats = ({ ...props }) => {
  return (
    <div className="quick flex h-24  w-full  justify-center  rounded border border-white  sm:w-56 sm:px-5 ">
      <div className="flex h-full w-1/12 items-center justify-center sm:w-1/5  ">
        {props.Icon}
      </div>
      <div className="flex h-full w-3/5  flex-col justify-center px-4">
        <h2 className="text-2xl font-bold text-white">{props.Sum}</h2>
        <p className="text-sm text-white">{props.Title}</p>
      </div>
      <div className="flex h-full w-1/5 items-center justify-center">
        {props.To ? (
          <Link href={props.To}>
            <Button
              isIconOnly
              color="warning"
              aria-label="Take a photo"
              className="!h-10 !w-10 rounded-full"
            >
              <BsArrowRight style={{ color: "#ffffff", fontSize: "1rem" }} />
            </Button>
          </Link>
        ) : (
          <Button
            isIconOnly
            color="warning"
            aria-label="Take a photo"
            className="!h-10 !w-10 rounded-full"
            disabled
          >
            <BsArrowRight style={{ color: "#ffffff", fontSize: "1rem" }} />
          </Button>
        )}
      </div>
    </div>
  )
}

export default Iamstats
