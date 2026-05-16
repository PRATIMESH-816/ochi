import React from "react";

const Card = () => {
  return (
    <div className="flex flex-col lg:flex-row p-5 sm:p-10 gap-5">
      
      {/* Left Big Card */}
      <div className="w-full lg:w-[48vw] h-[40vh] sm:h-[45vh] lg:h-[50vh] relative flex items-center justify-center rounded-2xl bg-[#004D43]">
        <img
          className="h-[10vw] sm:h-[6vw] lg:h-[5vw]"
          src="https://ochi.design/wp-content/uploads/2022/04/logo001.svg"
          alt=""
        />
        <button className="absolute left-5 sm:left-10 bottom-5 sm:bottom-10 px-3 sm:px-4 py-1 sm:py-2 border-2 rounded-full text-[#CDEA68] border-[#CDEA68] text-xs sm:text-sm">
          &copy;2019-2025
        </button>
      </div>

      {/* Right Section */}
      <div className="w-full lg:w-1/2 flex flex-col sm:flex-row gap-5 h-auto lg:h-[50vh]">
        
        {/* Card 1 */}
        <div className="w-full sm:w-1/2 h-[30vh] sm:h-[40vh] lg:h-full relative flex items-center justify-center rounded-2xl bg-[#212121]">
          <img
            className="h-[8vw] sm:h-[5vw]"
            src="https://ochi.design/wp-content/uploads/2022/04/logo002.svg"
            alt=""
          />
          <button className="absolute left-4 sm:left-6 bottom-4 sm:bottom-10 px-2 sm:px-3 py-1 sm:py-2 rounded-full border border-white text-white text-[10px] sm:text-xs uppercase">
            rating 5.0 on clutch
          </button>
        </div>

        {/* Card 2 */}
        <div className="w-full sm:w-1/2 h-[30vh] sm:h-[40vh] lg:h-full relative flex items-center justify-center rounded-2xl bg-[#212121]">
          <img
            className="h-[12vw] sm:h-[7vw]"
            src="https://ochi.design/wp-content/uploads/2022/04/logo003.png"
            alt=""
          />
          <button className="absolute left-4 sm:left-6 bottom-4 sm:bottom-10 px-2 sm:px-3 py-1 sm:py-2 rounded-full border border-white text-white text-[10px] sm:text-xs uppercase">
            business bootcamp alumni
          </button>
        </div>

      </div>
    </div>
  );
};

export default Card;