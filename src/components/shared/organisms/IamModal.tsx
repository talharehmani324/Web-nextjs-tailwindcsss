import { Modal, ModalBody, ModalContent, ModalHeader } from "@nextui-org/modal"

const IamModal = ({ ...props }) => {
  return (
    <Modal
      size={props.Size}
      isOpen={props.isOpen}
      onClose={props.onClose}
      backdrop="blur"
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1 text-center">
              <h1 className="py-5 text-2xl">{props.title}</h1>
            </ModalHeader>
            <ModalBody>{props.body}</ModalBody>
          </>
        )}
      </ModalContent>
    </Modal>
  )
}
export default IamModal
