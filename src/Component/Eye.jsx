import React, { useEffect, useState } from "react";

const Eye = () => {
  const [rotate, setrotate] = useState(0);

  useEffect(() => {
    window.addEventListener("mousemove", (e) => {
      let mouseX = e.clientX;
      let mouseY = e.clientY;

      let deltaX = mouseX - window.innerWidth / 2;
      let deltaY = mouseY - window.innerHeight / 2;

      let angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);

      setrotate(angle - 180);
    });
  });

  return (
    <div className="h-screen w-full overflow-hidden">
      <div
        data-scroll
        data-scroll-speed="-.8"
        className='h-full w-full bg-cover relative bg-center bg-[url("https://ochi.design/wp-content/uploads/2022/05/Top-Viewbbcbv-1-scaled.jpg")]'
      >
        <div className="hidden md:flex gap-4 md:gap-10 items-center justify-between absolute top-1/2 left-1/2 -translate-x-[50%] -translate-y-[50%]">
          <div className="h-[15vw] w-[15vw] md:h-[15vw] md:w-[15vw] rounded-full flex items-center justify-center bg-white">
            <div className="w-[10vw] h-[10vw] md:w-[10vw] md:h-[10vw] relative bg-black rounded-full">
              <div
                style={{
                  transform: `translate(-50%,-50%) rotate(${rotate}deg)`,
                }}
                className="line h-5 w-full absolute top-1/2 left-1/2"
              >
                <div className="w-[1.7vw] h-[1.7vw] bg-white rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="h-[15vw] w-[15vw] md:h-[15vw] md:w-[15vw] rounded-full flex items-center justify-center bg-white">
            <div className="w-[10vw] h-[10vw] md:w-[10vw] md:h-[10vw] relative bg-black rounded-full">
              <div
                style={{
                  transform: `translate(-50%,-50%) rotate(${rotate}deg)`,
                }}
                className="line h-5 w-full absolute top-1/2 left-1/2"
              >
                <div className="w-[1.7vw] h-[1.7vw] bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Eye;
