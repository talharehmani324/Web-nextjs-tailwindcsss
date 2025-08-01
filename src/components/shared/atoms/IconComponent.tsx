import React from "react"
import { AiOutlineControl, AiOutlineGroup, AiOutlineTeam, AiOutlineUserSwitch } from "react-icons/ai"
import { MdOutlinePolicy } from "react-icons/md"

const tileStyles = {
  color: "#ffffff",
  fontSize: "15rem",
}

const IconComponent = (iconName: string) => {
  switch (iconName) {
    case "MdOutlinePolicy":
      return <MdOutlinePolicy style={tileStyles} />
    case "AiOutlineControl":
      return <AiOutlineControl style={tileStyles} />
    case "AiOutlineUserSwitch":
      return <AiOutlineUserSwitch style={tileStyles} />
    case "AiOutlineGroup":
      return <AiOutlineGroup style={tileStyles} />
    case "AiOutlineTeam":
      return <AiOutlineTeam style={tileStyles} />
    default:
      return null // Handle default case or return a default icon
  }
}

export default IconComponent
