import Link from "next/link";
import { slider } from "@/assest/slider";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import Image from "next/image";

const Slider = () => {
  return (
    <div>
      <Carousel
        opts={{ align: "start" }}
        className="w-full  max-w-[14rem] mm:max-w-[16rem]  t:max-w-[40rem] l:max-w-[47rem] ll:max-w-[70rem] 4k:max-w-[94rem]"
      >
        <CarouselContent>
          {slider.map((item, index) => {
            const Icon = item.svgSrc;
            return (
              <CarouselItem
                key={index}
                className="flex-none w-90  md:w-96 lg:w-96 t:max-w-[21rem] l:max-w-[27rem]"
              >
                <div className="relative pb-24 overflow-visible">
                  <div className="h-52 md:h-64 lg:h-72 w-full  overflow-hidden rounded-xl max-w-[14rem] mm:max-w-[16rem] t:max-w-[19rem] l:max-w-[22rem]">
                    <Image
                      src={item.imgSrc}
                      alt={item.title}
                      className="object-cover w-full h-full select-none"
                    />

                    <div className="absolute top-[3.5rem] left-[10.5rem] mm:top-[3.5rem] mm:left-[12.5rem] t:left-[15.5rem]  t:top-[6.5rem] l:top-[9.5rem] l:left-[18.5rem] w-12 h-12 bg-white rounded-t-lg rounded-bl-lg shadow-md flex items-center justify-center">
                      <Image
                        src={Icon}
                        alt="Icon"
                        className="w-6 h-6 select-none"
                      />
                    </div>
                  </div>

                  <div className="absolute top-[7rem] p-[.1rem] left-[.7rem] max-w-[13rem] mm:max-w-[15rem] t:max-w-[16rem] t:left-[2.7rem] t:top-[10rem] l:top-[13rem] l:left-[3.7rem] mm:px-[.3rem] l:max-w-[18rem]  bg-white rounded-b-lg rounded-tl-lg shadow-lg  w-72 border-2 border-darkblue">
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {item.description}
                    </p>
                    <div className="mt-3">
                      <Link href="/services">
                        <span className="text-btnblue  underline">
                          {item.linkTitle}
                        </span>
                      </Link>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            );
          })}
        </CarouselContent>

        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
};

export default Slider;
