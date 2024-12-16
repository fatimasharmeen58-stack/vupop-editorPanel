import { FaCheck } from "react-icons/fa6";

const SuccessIcon = () => {
  return (
    <div className="flex flex-row items-center justify-center">
      <div className="w-20 h-20 bg-primary rounded-full bg-opacity-40 flex flex-row items-center justify-center">
        <div
          style={{ boxShadow: "0 4 4 0 rgba(248,253,36,0.25)" }}
          className="w-16 h-16 bg-primary rounded-full bg-opacity-60 flex flex-row items-center justify-center"
        >
          <div
            style={{
              boxShadow: "0 4 10 0 rgba(248,253,36,1)",
            }}
            className="w-12 h-12 bg-primary rounded-full bg-opacity-100 flex flex-row items-center justify-center text-backgroundColor text-xl font-bold"
          >
            <FaCheck />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessIcon;
