import TruckDelivery from "@/public/images/contact/truckdelivery.png";
import DeliveryPerson from "@/public/images/contact/handtohanddelivery.png";
import Transpot from "@/public/images/contact/transpot.png";
import Image from "next/image";
import { Textarea } from "../textarea";
import { TbMessageFilled } from "react-icons/tb";
import { Input } from "../input";
import { formData } from "@/assest/form";

const ContactForm = () => {
  return (
    <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 justify-center items-start p-4 mt-12">
      

      <div className="flex flex-col gap-4 w-full lg:w-1/2">
        <div className="relative w-full h-64 sm:h-80 md:h-80 lg:h-56 xl:w-[28rem] rounded-xl overflow-hidden">
          <Image
            src={TruckDelivery}
            alt="Truck delivery image"
            fill
            className="object-cover"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative w-full sm:w-2/3 xl:w-72 h-52 sm:h-60 md:h-68 lg:h-60 rounded-xl overflow-hidden">
            <Image
              src={DeliveryPerson}
              alt="Delivery Person image"
              fill
              className="object-cover"
            />
          </div>

          <div className="relative w-full sm:w-1/3 h-52 sm:h-60 md:h-68 lg:h-60 rounded-xl overflow-hidden">
            <Image
              src={Transpot}
              alt="Transport image"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>


      <div className="w-full lg:w-1/2 xl:w-2/1">
        <form
          className="w-full max-w-xl md:max-w-3xl xl:max-w-4xl mx-auto px-4 sm:px-8 py-4 sm:py-6 border-formborder border rounded-xl bg-formbgcolor shadow-md"
        >
          <h1 className="text-formheading text-xl sm:text-2xl font-bold text-center mb-6">
            Get in Touch with Us
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {formData.map((item, index) => {
              const Icon = item.icon;
              return (
                <div className="relative w-full" key={index}>
                  <span className="absolute left-3 top-3">
                    <Icon className="text-formIcons" size={20} />
                  </span>
                  <Input
                    type="text"
                    placeholder={item.filedName}
                    className="pl-10 w-full h-12 border-formfiledsborder font-poppins bg-whitecolor rounded-md"
                  />
                </div>
              );
            })}
          </div>

          <div className="relative mt-4">
            <span className="absolute top-3 left-3">
              <TbMessageFilled className="text-formIcons" size={20} />
            </span>
            <Textarea
              className="pl-10 w-full h-24 border-formfiledsborder font-poppins bg-whitecolor rounded-md resize-none"
              placeholder="Text*"
            />
          </div>

          <div className="text-center mt-6">
            <button
              type="submit"
              className="bg-btnblue hover:bg-darkblue px-8 py-2 rounded-md transition-colors text-white"
            >
              Submit
            </button>
          </div>
        </form>
      </div>

    </div>
  );
};

export default ContactForm;
