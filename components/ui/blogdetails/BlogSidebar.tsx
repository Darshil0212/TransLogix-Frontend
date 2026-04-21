import { Input } from "../input";
import { IoSearch } from "react-icons/io5";
import TrainBlog from "@/public/images/blog/trainblog.png";
import ShipBlog from "@/public/images/blog/shipblog.png";
import ShipOuterview from "@/public/images/blog/shipvisible.png";
import { FaCalendarAlt } from "react-icons/fa";
import Image from "next/image";

const BlogSidebar = () => {
  return (
    <div className="w-full max-w-md lg:max-w-sm xl:max-w-88">
      
      {/* Search */}
      <div className="relative mb-4">
        <Input
          type="text"
          placeholder="Search here"
          className="
            pr-10
            h-11
            w-full
            border-formfiledsborder
            bg-whitecolor
            font-poppins
            rounded-lg
          "
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2">
          <IoSearch size={16} className="text-formIcons" />
        </span>
      </div>

      <div className="flex flex-col gap-6">
        {/* Latest Posts */}
        <div className="bg-aboutCard rounded-lg p-4 sm:p-5">
          <h6 className="text-lg sm:text-xl border-b border-mixedborder inline-block mb-4">
            Latest Post
          </h6>

          <div className="flex flex-col gap-4">
            {[TrainBlog, ShipBlog, ShipOuterview].map((img, index) => (
              <div
                key={index}
                className="flex gap-3 bg-white rounded-lg p-3 items-start"
              >
                <Image
                  src={img}
                  alt="Blog image"
                  className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg"
                />

                <div className="flex flex-col gap-1">
                  <div className="flex gap-2 items-center text-sm">
                    <FaCalendarAlt className="text-darkblue" />
                    <p>March 23, 2013</p>
                  </div>

                  <p className="text-sm sm:text-base text-darkblue leading-snug">
                    {index === 0 &&
                      "Expedited Shipping: How It Works, Delivery..."}
                    {index === 1 &&
                      "Security in supply chain management."}
                    {index === 2 &&
                      "Importance of visibility in supply chain."}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="bg-aboutCard rounded-lg p-4 sm:p-5">
          <h6 className="text-lg sm:text-xl border-b border-mixedborder inline-block mb-4">
            Categories
          </h6>

          <div className="flex flex-col gap-3">
            {[
              "Maritime Transportation",
              "Land Freight Transportation",
              "Rail Freight Transportation",
              "Air Freight Transportation",
              "Agile Warehouse Facility",
              "Automated Forklifting",
            ].map((item, index) => (
              <p
                key={index}
                className="text-sm sm:text-base cursor-pointer border-b border-mixedborder text-darkblue hover:text-primary transition"
              >
                {item}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogSidebar;
