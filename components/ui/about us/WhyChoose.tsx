"use client";

import Image from "next/image";
import ExpertEmp from "@/public/images/team/expertemp.png";
import ExpertWorker from "@/public/images/team/expertworker.png";
import CheckedIcon from "@/public/svg/Checked.svg";
import { Separator } from "../separator";

const WhyChoose = () => {
  const AboutInfo = [
    "40 Experienced Loaders",
    "64 Skilled Warehouse Experts",
    "150 Professional Truck Drivers",
    "367 Dedicated Delivery Personnel",
  ];

  return (
    <div className="flex flex-col gap-10 px-4 sm:px-6 lg:px-12">
      <div className="flex flex-col items-center text-center gap-1.5">
        <h1 className="text-formheading font-semibold text-xl sm:text-2xl">
          Why Choose Us
        </h1>
        <p className="text-base sm:text-lg">Why Choose Us</p>
      </div>

      <div className="flex flex-wrap 2xl:flex-nowrap justify-center gap-3">
        <button className="bg-formheading w-full sm:w-auto sm:min-w-[16rem] px-5 py-3 rounded-lg border-newsborder border-b-2 text-white font-poppins!">
          Expert Employees
        </button>
        {[
          "Modern Technology",
          "Global Operation",
          "Warehouse Facility",
          "Priority Transportation",
        ].map((item, i) => (
          <button
            key={i}
            className="buttonAbout font-poppins! w-full sm:w-auto sm:min-w-[16rem]"
          >
            {item}
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-8">
        <div className="w-full lg:w-1/2">
          <div className="bg-aboutCard rounded-xl overflow-hidden aspect-[4/3] md:aspect-[5/3] lg:aspect-[4/3]  max-h-[420px] md:mx-auto lg:mx-0">
            <Image
              src={ExpertEmp}
              alt="Expert Employees"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex flex-col gap-5">
          <h1 className="text-2xl sm:text-3xl font-bold">Expert Employees</h1>

          <p className="text-sm sm:text-base leading-relaxed">
            We strive to achieve excellence and enhance our operations
            continuously. We ensure our services are well-organized and
            efficiently managed while maintaining quality standards.
          </p>

          <ul className="grid gap-4">
            {AboutInfo.map((info, index) => (
              <li key={index} className="flex items-center gap-3">
                <span className="bg-checkboxarrow p-2 rounded-md flex-shrink-0">
                  <Image src={CheckedIcon} alt="checked icon" />
                </span>
                <span className="text-sm sm:text-base">{info}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-10">
        <div className="flex flex-col items-center text-center gap-1.5">
          <h1 className="text-formheading font-semibold text-xl sm:text-2xl">
            Explore Solutions
          </h1>
          <p className="text-base sm:text-lg">
            About Solutions, Our love for logistics operation
          </p>
        </div>

        <div className="flex flex-col lg:flex-row lg:flex-row-reverse  items-center gap-8">
          <div className="w-full lg:w-1/2">
            <div className="aspect-[4/3] md:aspect-[5/3] lg:aspect-[4/3] max-h-[420px] overflow-hidden rounded-xl ml-auto">
              <Image
                src={ExpertWorker}
                alt="Solutions"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex flex-col gap-5">
            <h1 className="text-2xl sm:text-3xl font-bold">
              About Solutions, Our love for logistics operation
            </h1>

            <p className="text-sm sm:text-base leading-relaxed">
              Solutions Air freight service delivers the knowledge & opportunity
              to optimize every mile on every lane. We provide tailored
              logistics solutions.
            </p>

            <p className="text-sm sm:text-base leading-relaxed">
              With years of expertise, we take responsibility for performance
              and ensure smooth flow of goods under our charge.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold">1 star</h1>
                <h2 className="text-base sm:text-xl font-semibold">
                  Ranked Company
                </h2>
              </div>

              <Separator
                orientation="vertical"
                className="hidden sm:block h-12 bg-black"
              />

              <div>
                <h1 className="text-2xl sm:text-3xl font-bold">1+</h1>
                <h2 className="text-base sm:text-xl font-semibold">
                  Successful Logistics
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChoose;
