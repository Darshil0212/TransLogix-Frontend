"use client";

import Image from "next/image";
import bgCrop from "@/public/images/bgcrop.png";

const achievementInfo = [
  {
    total: "1K",
    title: "Successful",
    description: "Transportation",
  },
  {
    total: "1",
    title: "Land Freight",
    description: "Transportation",
  },
  {
    total: "1+",
    title: "Countries",
    description: "of Operation",
  },
  {
    total: "1",
    title: "Train Freight",
    description: "Transportation",
  },
];

const Achievement = () => {
  return (
    <div className="relative w-full overflow-hidden bg-darkblue py-12 sm:py-16 lg:h-80">
      
      {/* Background Image */}
      <Image
        src={bgCrop}
        alt="background"
        fill
        className="object-cover opacity-20"
        priority
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[rgba(22,69,158,0.6)] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full place-items-center">
          
          {achievementInfo.map((item, index) => (
            <div
              key={index}
              className="w-full max-w-[220px] rounded-2xl px-6 py-8 sm:py-10 text-center bg-white flex flex-col gap-1.5"
              style={{
                boxShadow:
                  "0px 32.23px 32.23px 0px rgba(123, 123, 123, 0.25)",
              }}
            >
              <h1 className="text-3xl sm:text-4xl font-bold text-darkblue">
                {item.total}
              </h1>
              <p className="text-sm sm:text-base text-darkblue font-medium">
                {item.title}
              </p>
              <p className="text-sm sm:text-base text-darkblue">
                {item.description}
              </p>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Achievement;
