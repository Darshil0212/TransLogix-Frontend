"use client";

import Image from "next/image";
import GirlThinking from "@/public/images/girlthinking.png";
import FaqSliderImg from "@/public/images/faqsidebar.png";

const SidebarImg = () => {
  return (
    <div className="relative w-full max-w-[26rem] mx-auto px-3">
      
  
      <Image
        src={GirlThinking}
        alt="Girl Thinking"
        className="
          scale-x-[-1]
          w-full
          h-[22rem]
          sm:h-[26rem]
          lg:h-[30rem]
          rounded-t-full
          rounded-bl-full
          object-cover
        "
        style={{
          boxShadow: "0px 0px 14px 0px rgba(0, 0, 0, 0.15)",
          border: "7px solid rgba(255, 255, 255, 1)",
        }}
      />


      <Image
        src={FaqSliderImg}
        alt="transport img"
        className="
          absolute
          w-[12rem]
          h-[12rem]
          sm:w-[14rem]
          sm:h-[14rem]
          lg:w-[17rem]
          lg:h-[17rem]
          rounded-full
          object-cover
          left-1/2
          -translate-x-1/2
          top-[14rem]
          sm:top-[18rem]
          lg:top-[21rem]
        "
        style={{
          boxShadow: "0px 0px 14px 0px rgba(0, 0, 0, 0.15)",
          border: "7px solid rgba(255, 255, 255, 1)",
        }}
      />
    </div>
  );
};

export default SidebarImg;
