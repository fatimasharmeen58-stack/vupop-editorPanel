import { RiCloseFill } from "react-icons/ri";

const FailIcon = () => {
  return (
    <div className="flex flex-row items-center justify-center">
      <div
        style={{ boxShadow: "0 4 4 0 rgba(182,53,53,0.25)" }}
        className="w-20 h-20 bg-[#B84242] rounded-full bg-opacity-40 flex flex-row items-center justify-center"
      >
        <div
          style={{ boxShadow: "0 4 4 0 rgba(182,53,53,0.25)" }}
          className="w-16 h-16 bg-[#B84242] rounded-full bg-opacity-60 flex flex-row items-center justify-center"
        >
          <div
            style={{
              boxShadow: "0 4 10 0 rgba(182,53,53,1)",
            }}
            className="w-12 h-12 bg-[#B84242] rounded-full bg-opacity-100 flex flex-row items-center justify-center text-white text-xl font-bold"
          >
            <RiCloseFill />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FailIcon;
