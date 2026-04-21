import Image from "next/image";
import TruckLatestBlog from "@/public/images/truckloadedlatestblg.png";
import Pagination from "@/components/ui/Service/Pagination";
import { GoArrowRight } from "react-icons/go";
import { latestBlog } from "@/assest/latestBlog";
import CommonHero from "@/components/ui/commonHero/CommonHero";

const BlogPage = () => {
  return (
    <div>
      <CommonHero image={TruckLatestBlog} title="Latest Blog" />

      <div className="container mx-auto my-20 px-4">
        <div
          className="
            grid grid-cols-1
            ml:grid-cols-1
            t:grid-cols-2
            l:grid-cols-3
            ll:grid-cols-4
            gap-12
            place-items-center
          "
        >
          {latestBlog.map((item, index) => (
            <div
              key={index}
              className="
                w-full
                max-w-sm
                bg-white
                rounded-xl
              "
            >

              <div className="relative h-64  overflow-hidden rounded-xl">
                <Image
                  src={item.img}
                  alt="Truck image"
                  className="w-full h-full  object-cover"
                />

       
                <span
                  className="
                    absolute
                    top-4
                    left-4
                    bg-btnblue
                    border-2 border-btnblue
                    text-white
                    px-3
                    py-1.5
                    rounded-lg
                    text-sm
                  "
                >
                  {item.date}
                </span>
              </div>

              {/* CONTENT */}
              <div className="flex flex-col gap-2 p-4">
                <p className="text-sm font-medium text-gray-800">
                  {item.title}
                </p>

                <p className="flex gap-1 items-center text-darkblue cursor-pointer">
                  {item.link}
                  <GoArrowRight />
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Pagination />
    </div>
  );
};

export default BlogPage;
