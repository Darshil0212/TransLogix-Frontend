"use client";

import Image from "next/image";
import { workprocess } from "@/assest/workprocess";

const WorkProcess = () => {
  return (
    <div className="my-12 flex flex-col gap-8 px-4 sm:px-6 lg:px-12">
      <div className="text-center">
        <h1 className="text-darkblue text-xl sm:text-2xl font-bold my-2">
          Our Work Process
        </h1>
        <p className="text-sm sm:text-base">
          We always follow the best ways of logistics
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
        {workprocess.map((item, index) => (
          <div
            key={index}
            className="bg-cardprocessbg border-formborder border-2 w-full max-w-[360px] px-5 py-3 rounded-3xl shadow-formshadow"
          >
            <div className="flex flex-col gap-5 justify-center items-center">
              <div className="relative w-full">
                <Image
                  src={item.img}
                  alt={item.alt}
                  className="w-full aspect-square rounded-xl object-cover my-5"
                />
                <div className="absolute inset-0 bg-black/20 rounded-xl my-5" />
              </div>

              {/* Content */}
              <div className="flex flex-col justify-center items-center gap-4 px-4 text-center mb-5">
                <span className="text-2xl sm:text-3xl bg-formheading rounded-full w-14 h-14 sm:w-16 sm:h-16 text-white flex justify-center items-center">
                  {item.processCount}
                </span>

                <h1 className="text-xl sm:text-2xl font-semibold">
                  {item.title}
                </h1>

                <p className="text-sm sm:text-base">{item.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkProcess;
