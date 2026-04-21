import Image from "next/image";
import PlainNewslatter from "@/public/images/plainnewslatter.png";
import PlainNewslatter1 from "@/public/images/plainnewslatter1.png";
import { IoMail } from "react-icons/io5";
import { Input } from "../input";

const HomeNewslatter = () => {
  return (
    <div className="mx-auto my-10 px-4 sm:px-6 lg:px-0 max-w-7xl">
      <div
        className="
          grid grid-cols-1
          lg:grid-cols-[1fr_2fr_1fr]
          gap-6
          p-6 sm:p-8
          border-newsborder border-2
          bg-formbgcolor
          rounded-xl
        "
      >
        {/* LEFT IMAGE */}
        <div className="relative hidden lg:flex justify-start">
          <Image
            src={PlainNewslatter}
            alt="Plain image"
            className="w-56 h-48 object-cover rounded-2xl"
          />
          <div className="absolute inset-0 w-56 h-48 rounded-2xl bg-black/40" />
        </div>

        {/* CENTER */}
        <div className="flex flex-col items-center text-center gap-4 relative">
          <span className="bg-formheading w-16 h-16 sm:w-18 sm:h-18 rounded-full flex justify-center items-center lg:absolute lg:-top-18">
            <IoMail className="text-white" size={36} />
          </span>

          <h1 className="text-xl sm:text-2xl text-formheading font-semibold mt-2">
            Subscribe Our Newsletter
          </h1>

          <p className="max-w-md text-sm sm:text-base">
            Stay updated with our latest news and exclusive offers. Join our
            community today!
          </p>

          {/* Input + Button */}
          <div className="flex flex-col sm:flex-row w-full max-w-md gap-3 mt-2">
            <Input
              type="email"
              placeholder="Type your e-mail"
              className="flex-1 px-4 h-12 bg-whitecolor font-poppins border border-gray-300 focus:outline-none rounded-xl"
            />
            <button
              className="bg-btnbgcolor text-white px-6 h-12 rounded-xl hover:bg-darkblue transition"
              style={{
                boxShadow: "0px 0px 4px 0px rgba(0, 0, 0, 0.15)",
              }}
            >
              Subscribe
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative hidden lg:flex justify-end">
          <Image
            src={PlainNewslatter1}
            alt="Plain image"
            className="w-56 h-48 object-cover rounded-2xl"
          />
          <div className="absolute inset-0  w-56 h-48 rounded-2xl bg-black/40" />
        </div>
      </div>
    </div>
  );
};

export default HomeNewslatter;
