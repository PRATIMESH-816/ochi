import React from 'react'

const About = () => {
  return (
    <div className='bg-[#CDEA68] p-6 md:p-10 lg:p-20 rounded-tl-3xl w-full rounded-tr-3xl'>
      <h1 className='text-[5vw] md:text-[3vw] lg:text-[4vw] font-[font1] leading-[5vw] md:leading-[3vw] lg:leading-[4vw] tracking-tight'>We craft category-defining presentations, brand identities, and digital experiences that drive funding, sales, and market leadership.</h1>
      <div className='w-full flex flex-col lg:flex-row border-t-2 border-[#B3CC5E] pt-5 mt-6 md:mt-10 gap-6 md:gap-10'>
        <div className='w-full lg:w-1/2'>
          <h1 className='text-[6vw] md:text-[3vw] lg:text-[4vw]'>How we can help</h1>
          <button className='flex uppercase items-center gap-5 px-6 md:px-8 py-3 md:py-5 bg-black text-white rounded-full mt-5 text-xs md:text-sm'>Read More
            <div className='h-3 w-3 rounded-full bg-white'></div>
          </button>
        </div>
        <div className='w-full lg:w-1/2 h-[40vh] md:h-[50vh] lg:h-[60vh]'><img className='rounded-2xl bg-cover w-full h-full object-cover' src="https://ochi.design/wp-content/uploads/2022/05/Homepage-Photo-1326x939.jpg" alt="" /></div>
      </div>
    </div>
  )
}

export default About
