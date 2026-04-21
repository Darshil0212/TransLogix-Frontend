import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../carousel";
import Image from "next/image";
import GetInTouchImg from "@/public/images/getintouch.png";
import { peopleData } from "@/assest/testimonails";
import { Input } from "../input";
import { TbMessageFilled } from "react-icons/tb";
import { Textarea } from "../textarea";
import { formData } from "@/assest/form";

const HomeTestimonial = () => {
  return (
    <div className="flex flex-col gap-10 px-4 md:px-6 lg:px-0 mb-32">
      
     
      <div>
        <h1 className="text-darkblue text-2xl md:text-3xl font-bold text-center my-2">
          Testimonials
        </h1>
        <p className="text-center text-sm md:text-base">
          Set Your Logistics Journey in Motion
        </p>
      </div>

      <div className="mx-auto w-full">
        <Carousel
          opts={{ align: "start" }}
          className="w-full max-w-56 mx-auto ml:max-w-[19rem] t:max-w-[41rem] l:max-w-[50rem] ll:max-w-[74rem]"
        >
          <CarouselContent className="flex gap-6">
            {peopleData.map((item, index) => (
              <CarouselItem
                key={index}
                className="flex-none w-full sm:w-88 md:w-[24rem]"
              >
                <div
                  className="flex flex-col ml:flex-row  ml:rounded-full items-center gap-4 rounded-md px-4 py-3 transition-colors  ml:h-[9rem] "
                  style={{
                    border: "0.46px solid #16459E80",
                    boxShadow: "0px 0px 12.06px 0px #0000001A",
                  }}
                >
                  <div className="relative w-16 h-16 md:w-20 md:h-20 shrink-0">
                    <Image
                      src={item.img}
                      alt={item.name}
                      fill
                      className="rounded-full border-4 border-darkblue object-cover select-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <h1 className="text-sm md:text-base font-semibold">
                      {item.name}
                    </h1>
                    <p className="text-xs md:text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>

    
     <div className="relative container mx-auto px-0 l:px-4 py-10">

  <div className="relative w-full h-[18rem] sm:h-[22rem] md:h-[26rem] lg:h-[32rem] rounded-2xl ">
    <Image
      src={GetInTouchImg}
      alt="get in touch"
      fill
      className="object-cover hidden l:inline-block rounded-2xl "
      priority
    />

    {/* Form Card */}
    <div
      className="
        bg-formbgcolor border border-formborder
        w-full max-w-sm
        mx-auto mt-6
        lg:absolute
        lg:left-16
        lg:top-1/2
        lg:-translate-y-1/2
        lg:mt-0
        rounded-xl
      "
      style={{ boxShadow: "0px 0px 14px rgba(0,0,0,0.08)" }}
    >
      <form className="px-6 py-6">
        <h1 className="text-formheading text-lg md:text-xl font-bold text-center mb-4">
          Get in Touch with Us
        </h1>

        {formData.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="relative mb-3">
              <span className="absolute left-4 top-1/2 -translate-y-1/2">
                <Icon size={16} className="text-formIcons" />
              </span>
              <Input
                type="text"
                placeholder={item.filedName}
                className="
                  pl-11
                  h-[2.6rem]
                  w-full
                  border-formfiledsborder
                  bg-whitecolor
                  font-poppins
                "
              />
            </div>
          );
        })}

        {/* Textarea */}
        <div className="relative mb-4">
          <span className="absolute left-4 top-3">
            <TbMessageFilled size={16} className="text-formIcons" />
          </span>
          <Textarea
            placeholder="Text*"
            className="
              pl-11
              min-h-[5rem]
              w-full
              border-formfiledsborder
              bg-whitecolor
              font-poppins
            "
          />
        </div>

        {/* Button */}
        <div className="text-center">
          <button
            type="submit"
            className="
              bg-btnblue hover:bg-darkblue
              text-white
              px-10 py-2
              rounded-md
              transition
              w-full
            "
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  </div>
</div>


    </div>
  );
};

export default HomeTestimonial;
