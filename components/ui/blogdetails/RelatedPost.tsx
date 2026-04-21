import { latestBlog } from "@/assest/latestBlog";
import Image from "next/image";
import { GoArrowRight } from "react-icons/go";

const RelatedPost = () => {
  return (
    <div className="w-full">
      <div>
        <h1 className="text-xl sm:text-2xl text-center my-6 font-semibold text-darkblue">
          Related Posts
        </h1>
      </div>

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-y-8
          gap-x-6
          px-4
          sm:px-0
          place-items-center
        "
      >
        {latestBlog.slice(3, 6).map((item, index) => (
          <div
            key={index}
            className="
              w-full
              max-w-[20rem]
              sm:w-80
              h-auto
              sm:h-96
            "
          >
            <div
              className="
                w-full
                h-[14rem]
                sm:h-[16rem]
                lg:h-80
                relative
              "
            >
              <Image
                src={item.img}
                alt="Truck image"
                className="w-full h-full rounded-xl object-cover overflow-hidden blogcard"
              />

              <span
                className="
                  bg-btnblue
                  border-btnblue
                  border-2
                  text-white
                  px-2.5
                  py-2
                  rounded-lg
                  absolute
                  top-4
                  lg:bottom-64
                  left-4
                "
              >
                {item.date}
              </span>
            </div>

            <div className="flex flex-col p-2">
              <p className="text-sm sm:text-base">{item.title}</p>
              <p className="flex gap-1 items-center text-darkblue">
                {item.link}
                <span>
                  <GoArrowRight />
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedPost;
