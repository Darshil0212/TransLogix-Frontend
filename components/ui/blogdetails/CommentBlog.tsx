import Image from "next/image";
import Person1Comment from "@/public/images/blog/person1comment.png";
import Person2Comment from "@/public/images/blog/person2comment.png";
import Person3Comment from "@/public/images/blog/person3comment.png";
import { Input } from "../input";
import { Textarea } from "../textarea";

const comments = [
  {
    name: "Robert Fox",
    date: "October 24, 2018",
    message:
      "Ished fact that a reader will be distrol acted bioii the.ished fact that a reader will be distrol acted lorenet Aliquam reader will be distrol acted",
    img: Person1Comment,
  },
  {
    name: "Dianne Russell",
    date: "March 23, 2013",
    message:
      "Ished fact that a reader will be distrol acted bioii the.ished fact that a reader will be distrol acted lorenet Aliquam reader will be distrol acted",
    img: Person2Comment,
  },
  {
    name: "Ralph Edwards",
    date: "October 31, 2017",
    message:
      "Ished fact that a reader will be distrol acted bioii the.ished fact that a reader will be distrol acted lorenet Aliquam reader will be distrol acted",
    img: Person3Comment,
  },
];

const CommentBlog = () => {
  return (
    <div>
      <div>
        <h1 className="text-xl sm:text-2xl text-center my-8 sm:my-10 font-semibold text-darkblue">
          Comment
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">

          {/* Comments */}
          <div className="space-y-4">
            {comments.map((item, index) => (
              <div
                key={index}
                className="
                  flex 
                  flex-col 
                  sm:flex-row 
                  gap-4 
                  p-4 
                  sm:p-5 
                  border 
                  rounded-xl 
                  bg-[#f8faff] 
                  shadow-sm
                "
                style={{ boxShadow: "0px 0px 14px 0px rgba(0, 0, 0, 0.08)" }}
              >
                <Image
                  src={item.img}
                  alt={item.name}
                  className="
                    rounded-full 
                    object-cover 
                    mx-auto
                    w-22 
                    h-22 
                    sm:w-22 
                    sm:h-22
                  "
                  style={{ border: "4px solid rgba(22, 69, 158, 1)" }}
                />

                <div className="flex-1">
                  <div className="flex flex-col justify-center items-center sm:flex-row sm:justify-between sm:items-center">
                    <h1 className="font-semibold text-lg sm:text-lg">
                      {item.name}
                    </h1>
                    <p className="text-md sm:text-sm">
                      {item.date}
                    </p>
                  </div>

                  <p className="mt-2 text-md leading-relaxed">
                    {item.message}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Comment Form */}
          <div
            className="border rounded-xl p-4 sm:p-6 bg-[#f8faff]"
            style={{ boxShadow: "0px 0px 14px 0px rgba(0, 0, 0, 0.08)" }}
          >
            <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">
              Leave a Comment
            </h3>

            <form className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 font-poppins bg-white h-12"
                />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border rounded-lg outline-none focus:ring-2 font-poppins bg-white h-12"
                />
              </div>

              <Textarea
                rows={5}
                placeholder="Enter your message"
                className="w-full px-4 py-3 my-6 sm:my-8 border rounded-lg outline-none focus:ring-2 font-poppins bg-white"
              />

              <div className="flex justify-center items-center my-3">
                <button
                  type="submit"
                  className="
                    bg-btnblue 
                    hover:bg-darkblue 
                    text-white 
                    px-6 
                    py-2 
                    rounded-lg 
                    transition
                  "
                >
                  Post a Comment
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CommentBlog;
