import React, { useEffect, useState } from "react";

const CenterEye = () => {
  const [rotate, setRotate] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      let deltaX = e.clientX - window.innerWidth / 2;
      let deltaY = e.clientY - window.innerHeight / 2;

      let angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
      setRotate(angle - 180);
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div  className="w-full min-h-screen bg-[#CDEA68] flex flex-col items-center justify-center px-5 sm:px-10 lg:px-20 py-10">

      {/* Text */}
      <div className="relative w-full flex flex-col items-center justify-center text-center">
        {["READY", "TO START", "THE PROJECT?"].map((item, idx) => (
          <h1
            key={idx}
            className="text-[12vw] sm:text-[10vw] lg:text-[12vw] font-[font4] leading-[10vw] sm:leading-[9vw] lg:leading-[10vw] text-[#212121] font-bold"
          >
            {item}
          </h1>
        ))}

        {/* Eyes */}
        <div className="absolute flex gap-6 sm:gap-10 items-center justify-center 
          top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">

          {[1, 2].map((_, i) => (
            <div
              key={i}
              className="h-[18vw] w-[18vw] sm:h-[14vw] sm:w-[14vw] lg:h-[10vw] lg:w-[10vw] 
              rounded-full flex items-center justify-center bg-white"
            >
              <div className="h-[10vw] w-[10vw] sm:h-[8vw] sm:w-[8vw] lg:h-[6vw] lg:w-[6vw] rounded-full relative bg-black">

                <div
                  style={{
                    transform: `translate(-50%, -50%) rotate(${rotate}deg)`
                  }}
                  className="absolute left-1/2 top-1/2 w-full h-4"
                >
                  <div className="h-[2vw] w-[2vw] sm:h-[1.5vw] sm:w-[1.5vw] lg:h-[1vw] lg:w-[1vw] bg-white rounded-full"></div>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Buttons */}
      <div className="flex mt-10 sm:mt-16 lg:mt-20 gap-3 flex-col items-center justify-center">

        <button className="flex gap-4 sm:gap-6 items-center px-5 sm:px-6 py-3 sm:py-4 rounded-full uppercase bg-black text-white text-xs sm:text-sm">
          start the project
          <div className="h-2 w-2 rounded-full bg-white"></div>
        </button>

        <h1 className="text-sm sm:text-base">OR</h1>

        <button className="flex gap-4 sm:gap-6 items-center px-5 sm:px-6 py-3 sm:py-4 rounded-full border-2 uppercase bg-transparent text-black text-xs sm:text-sm">
          hello@ochidesign
          <div className="h-2 w-2 rounded-full bg-black"></div>
        </button>

      </div>
    </div>
  );
};

export default CenterEye;