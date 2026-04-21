import TruckBlog from "@/public/images/truckblog.png";
import Image from "next/image";
import AdminRole from "@/public/images/adminrole.png";
import { TbMessageFilled } from "react-icons/tb";
import { blogInfo } from "@/assest/blog";
import Link from "next/link";

const HomeBlog = () => {
  return (
    <div className="flex flex-col  gap-8">
      <div>
        <h1 className="text-darkblue text-2xl font-bold text-center my-2">
          Latest Blog
        </h1>
        <p className="text-center">Explore All Our Logistics Articles</p>
      </div>
      <div className="flex justify-center gap-6 flex-col lg:flex-row ">
        {
          blogInfo.map((item,index)=>{
            const Icon = item.comment
            return (
               <div className="flex my-9 md:justify-center md:items-center flex-col md:flex-row px-4 " key={index}>
          <div className="w-full h-72 t:h-[20rem] l:h-[26rem] ll:h-[21rem]">
            <Image
              src={item.img}
              alt="Truck image"
              className="w-full h-full ms:rounded-tl-xl ms:rounded-tr-xl  t:rounded-tr-none  t:rounded-br-none t:rounded-bl-xl  object-cover overflow-hidden"
            />
          </div>
          <div
            style={{
              border: "0.5px solid #16459E80",
              boxShadow: "0px 0px 14px 0px #00000026",
            }}
            className="w-full h-full ms:rounded-b-xl t:rounded-bl-none t:rounded-tr-xl ll:h-[21rem]"
          >
            <div className="flex flex-col gap-3 px-4 py-2">
              <div className="flex justify-between ">
                <div className="flex justify-center items-center gap-3.5">
                  <div className="w-10 h-10">
                    <Image
                      src={item.roleImg}
                      alt={item.alt}
                      className="w-full h-full rounded-full "
                    />
                  </div>
                  <p>{item.role}</p>
                </div>
                <div className="flex gap-2.5 items-center">
                  <Icon className="text-btnblue text-2xl" />
                  <span>{item.commentCount}</span>
                </div>
              </div>
              <div>
                <h1 className="text-xl font-semibold my-2">
                 {item.title}
                </h1>
              </div>
              <div className="border-b-2 border-dashed my-2"></div>
              <div>
                <p className="text-sm">
                  {item.description}
                </p>
              </div>
              <div>
                <Link href={"/blog"}>
                <p className="underline text-btnblue text-md">{item.link}</p>
                </Link>
              </div>
            </div>
          </div>
        </div>
            )
          })
        }

      </div>
    </div>
  );
};

export default HomeBlog;
