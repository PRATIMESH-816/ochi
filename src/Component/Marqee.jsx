// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'

function Marqee() {

  return ( 
    <div data-scroll data-scroll-section data-scroll-speed =".3" className='w-full bg-[#004D43] rounded-tl-3xl rounded-tr-3xl py-20'>
      <div className='uppercase border-t-2 border-b-2 pt-7   border-zinc-500  flex  overflow-hidden text-white whitespace-nowrap'>
        <motion.h1 initial = {{x:0}} animate = {{x:"-100%"}} transition={{ease:"linear", duration : 5 , repeat:Infinity} }   className='text-[25vw] font-[font3] pr-10 leading-none  -mt-[5vw] '>we are ochi</motion.h1>
        <motion.h1 initial = {{x:0}} animate = {{x:"-100%"}} transition={{ease:"linear", duration : 5 , repeat:Infinity} }  className='text-[25vw] font-[font3] pr-10 leading-none  -mt-[5vw] '>we are ochi</motion.h1>
      </div>
    </div>
  )
}

export default Marqee
