import { IoIosNotificationsOutline } from "react-icons/io"
import { Dropdown, DropdownItem, DropdownMenu, DropdownSection, DropdownTrigger } from "@nextui-org/dropdown"

const NotificationBell = ({ ...props }) => {
  return (
    <Dropdown>
      <DropdownTrigger>
        <div className="relative flex  h-10 w-10 cursor-pointer items-center justify-center">
          <IoIosNotificationsOutline
            style={{ color: "#ffffff", fontSize: "2rem" }}
          />

          <div
            style={{
              display: props.Counter && props.Counter > 0 ? "flex" : "none",
            }}
            className="quick absolute bottom-0 left-0 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs text-white"
          >
            {props.Counter < 10 ? props.Counter : "+9"}
          </div>
        </div>
      </DropdownTrigger>
      <DropdownMenu variant="faded" aria-label="Dropdown menu with description">
        <DropdownSection title="Actions" showDivider>
          <DropdownItem key="new" shortcut="⌘N" description="Create a new file">
            New file
          </DropdownItem>
          <DropdownItem
            key="copy"
            shortcut="⌘C"
            description="Copy the file link"
          >
            Copy link
          </DropdownItem>
          <DropdownItem
            key="edit"
            shortcut="⌘⇧E"
            description="Allows you to edit the file"
          >
            Edit file
          </DropdownItem>
        </DropdownSection>
        <DropdownSection title="Danger zone">
          <DropdownItem
            key="delete"
            className="text-danger"
            color="danger"
            shortcut="⌘⇧D"
            description="Permanently delete the file"
          >
            Delete file
          </DropdownItem>
        </DropdownSection>
      </DropdownMenu>
    </Dropdown>
  )
}

export default NotificationBell
