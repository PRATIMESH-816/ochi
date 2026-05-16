// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaArrowUpLong } from "react-icons/fa6";
import { GiDuration } from "react-icons/gi";
import React from "react";

function LandingPage() {
 
  return (
    <div className="w-full h-screen pt-1 mt-12 md:mt-0">
      <div className="textstructure md:mt-40 px-4 md:px-10 mt-20">
        {["we create", "eye-opening", "presentaion"].map((item, idx) => {
          return (
            <div key={idx} className="masker">
              <div className="w-fit flex items-center flex-wrap">
                {idx === 1 && (
                  <motion.div initial = {{width:0}} animate = {{width:idx===1?"20vw":"9vw"}} transition={{ease:"linear", duration:0.5}}
                   
                    className=" md:w-[9vw] md:h-[5.9vw] w-[15vw] h-[10vw] pt-1 bg-cover mt-2 bg-red-200 bg-[url(https://ochi.design/wp-content/uploads/2022/04/content-image01.jpg)] rounded-xl overflow-hidden "
                  >
                    
                  </motion.div>
                )}
                <h1 className="uppercase text-black text-[6vw] md:text-[9vw] md:leading-[7.2vw] leading-[5vw] h-full font-[font4] font-bold">
                  {item}
                </h1>
              </div>
            </div>
          );
        })}
      </div>
      <div className="border-t mt-8 md:mt-35 flex flex-col md:flex-row md:justify-between md:items-center border-[#212121] px-4 md:px-0">
        {[
          "Presentation and storytelling agency",
          "For innovation teams and global brands",
        ].map((item, idx) => {
          return (
            <p key={idx} className="px-4 md:px-10 py-3 md:py-7 text-sm md:text-[18px]">
              {item}
            </p>
          );
        })}

        <div className="start flex justify-between items-center uppercase px-4 md:pr-10 md:gap-2 gap-2 mt-4 md:mt-0">
          <div className="border px-4 md:px-7 py-2 border-[#212121] rounded-full text-xs md:text-[18px] font-[font1]">
            start the project
          </div>
          <span className="border px-2 py-2 rounded-full rotate-45">
            <FaArrowUpLong />
          </span>
        </div>
      </div>
    </div>
  );
}

export default LandingPage;
