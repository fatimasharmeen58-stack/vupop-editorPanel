import React from "react";

const Clock = () => {
  return (
    <div className="border-[30px] border-primary rounded-full font-League_Spartan relative">
      <div className="Hours w-[185px] h-[183px] relative m-2">
        <div className="Am left-[79px] top-0 absolute text-center">
          <div className="flex flex-col items-center">
            <span className="text-primary text-sm font-normal">12AM</span>
            <img src="/icons/bedtime.png" alt="" />
          </div>
        </div>
        <div className=" left-[135px] top-[11px] absolute text-center text-white text-sm font-normal">
          2
        </div>
        <div className=" left-[44px] top-[159px] absolute text-center text-white text-sm font-normal">
          2
        </div>
        <div className=" left-[166px] top-[131px] absolute text-center text-white text-sm font-normal">
          8
        </div>
        <div className=" left-[14px] top-[40px] absolute text-center text-white text-sm font-normal">
          8
        </div>
        <div className=" left-[167px] top-[40px] absolute text-center text-white text-sm font-normal">
          4
        </div>
        <div className=" left-[15px] top-[131px] absolute text-center text-white text-sm font-normal">
          4
        </div>
        <div className=" left-[133px] top-[159px] absolute text-center text-white text-sm font-normal">
          10
        </div>
        <div className=" left-[42px] top-[11px] absolute text-center text-white text-sm font-normal">
          10
        </div>
        <div className="Am left-[159px] top-[84px] absolute text-center">
          <span className="text-primary text-sm font-normal">6</span>
          <span className="text-primary text-sm font-normal">am</span>
        </div>
        <div className="Pm left-0 top-[84px] absolute text-center">
          <span className="text-primary text-sm font-normal">6</span>
          <span className="text-primary text-sm font-normal">pm</span>
        </div>
        <div className="Pm left-[79px] top-[148px] absolute text-center">
          <div className="flex flex-col items-center gap-1">
            <img className="w-5" src="/icons/clear_day.svg" alt="" />
            <span className="text-primary text-sm font-normal">12pm</span>
          </div>
        </div>
      </div>
      <div className="w-[245px] h-[245px] border-[10px] border-secondary border-b-primary rounded-full absolute -top-6 -left-6"></div>
    </div>
  );
};

export default Clock;
