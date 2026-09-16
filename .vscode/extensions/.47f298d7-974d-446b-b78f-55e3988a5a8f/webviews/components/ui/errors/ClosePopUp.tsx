import { IoMdClose } from "react-icons/io";

interface Props {
  handleClose(): void;
}

function ClosePopUp({ handleClose }: Props) {
  return (
    <div className="h-0 flex w-full justify-end">
      <IoMdClose
        className="h-5 w-5 cursor-pointer text-gray-900 duration-200 hover:text-gray-800"
        onClick={handleClose}
      />
    </div>
  );
}

export default ClosePopUp;
