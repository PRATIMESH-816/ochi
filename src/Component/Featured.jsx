import React, { useState } from "react";

function Featured() {
  const [active, setActive] = useState(null);

  const Projects = [
    {
      title: "Salience Labs",
      image:
        "https://ochi.design/wp-content/uploads/2025/02/Salience_Website_cover-663x551.png",
    },
    {
      title: "Medallia Experiences",
      image:
        "https://ochi.design/wp-content/uploads/2025/08/Med_Website_0.png",
    },
    {
      title: "Soma Energy",
      image:
        "https://ochi.design/wp-content/uploads/2025/08/Soma_Website_0-1.png",
    },
    {
      title: "AH2 & Matt Horn",
      image:
        "https://ochi.design/wp-content/uploads/2024/08/Frame-481692-1-663x551.png",
    },
  ];

  return (
    <div className="relative">
      {/* Heading */}
      <div className="pt-10 md:pt-20 px-6 md:pl-10 border-b pb-4 md:pb-6 border-zinc-600">
        <h1 className="text-[6vw] md:text-[4vw] font-bold">Featured projects</h1>
      </div>

      {/* Grid */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 p-6 md:p-10">
        {Projects.map((project, idx) => {
          return (
            <div
              key={idx}
              onMouseEnter={() => setActive(project)}
              onMouseLeave={() => setActive(null)}
              className="cursor-pointer"
            >
              {/* Title */}
              <div className="flex items-center gap-4">
                <div className="h-3 w-3 rounded-full bg-black"></div>
                <h5 className="uppercase tracking-tight text-[16px]">
                  {project.title}
                </h5>
              </div>

              {/* Image */}
              <div className="pt-4">
                <div className="overflow-hidden rounded-xl">
                  <img
                    className="h-[60vh] md:h-[80vh] w-full object-cover transition-transform duration-500 ease-out hover:scale-110"
                    src={project.image}
                    alt={project.title}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

     
      {active && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none">
          <h1 className="text-[9vw] whitespace-nowrap font-[font4] text-[#CDEA68]">{active.title}</h1>
        </div>
      )}

      <div className="flex items-center justify-center m-10" > 
        <button className="uppercase px-7 py-5 bg-black text-white text-xl rounded-full flex items-center justify-between gap-5">view all case studies <div className="h-2 w-2 rounded-full bg-white"></div></button> 
        
      </div>
    </div>
  );
}

export default Featured;