"use client";

import Image from "next/image";
import ServiceMainImg from "@/public/images/ourservicesheroimg.png";
import { slider } from "@/assest/slider";
import Link from "next/link";
import CommonHero from "@/components/ui/commonHero/CommonHero";

const ServicesPage = () => {
  return (
    <div>
      <CommonHero image={ServiceMainImg} title="Our services" />

      <div className="container mx-auto my-16 px-4">
        <div
          className="grid grid-cols-1 
          ml:grid-cols-1 
          t:grid-cols-2 
          l:grid-cols-3 
          ll:grid-cols-4
          gap-10 place-items-center"
        >
          {slider.map((item, index) => {
            const Icon = item.svgSrc;

            return (
              <div key={index} className="w-full max-w-sm">
                <div className="relative pb-24">
                  <div className="h-52 t:h-60 l:h-64 overflow-hidden rounded-xl">
                    <Image
                      src={item.imgSrc}
                      alt={item.title}
                      className="object-cover w-full h-full"
                    />
                  </div>

                  <div
                    className="
                      absolute
                      right-[5%]
                      top-[37%]
                      mm:top-[44%]
                      t:top-[48%]
                      l:top-[50%]
                      -translate-y-1/2
                      w-12 h-12
                      bg-white
                      rounded-t-lg
                      rounded-bl-lg
                      shadow-md
                      flex items-center justify-center
                      border
                      z-10
                    "
                  >
                    <Image src={Icon} alt="Icon" className="w-6 h-6" />
                  </div>

                  <div
                    className="
                      absolute
                      left-1/2 -translate-x-1/2
                      bottom-0
                      bg-white
                      rounded-b-xl
                      rounded-tl-xl
                      shadow-lg
                      p-4
                      w-[90%]
                      border-2 border-darkblue
                    "
                  >
                    <h3 className="font-semibold text-base t:text-lg">
                      {item.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1 line-clamp-3">
                      {item.description}
                    </p>

                    <div className="mt-3">
                      <Link
                        href={`/services/${item.title
                          .toLowerCase()
                          .trim()
                          .replace(/\s+/g, "-")}`}
                      >
                        <span className="text-btnblue font-semibold hover:text-darkblue transition-colors underline">
                          {item.linkTitle}
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
