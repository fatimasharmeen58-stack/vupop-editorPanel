const InfoContainer = ({ children, message }) => {
  return (
    <div className="w-96 h-52 bg-[#363636] rounded-lg flex flex-row items-center justify-center">
      <div className="flex flex-col items-center gap-5">
        {children}
        <span className="font-League_Spartan">{message}</span>
      </div>
    </div>
  );
};

export default InfoContainer;
