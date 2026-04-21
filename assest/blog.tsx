import { TbMessageFilled } from "react-icons/tb";
import AdminRole from "@/public/images/adminrole.png";
import TruckBlog from "@/public/images/truckblog.png";
import ManagerRole from "@/public/images/personblog.png";
import { StaticImageData } from "next/image";
import { IconType } from "react-icons";
type BlogSchema = {
  role: string;
  roleImg: StaticImageData;
  comment: IconType;
  commentCount: string;
  title: string;
  description: string;
  link: string;
  alt: string;
  alttruck: string;
  img: StaticImageData;
};

export const blogInfo: BlogSchema[] = [
  {
    role: "By Admin",
    roleImg: AdminRole,
    img: TruckBlog,
    comment: TbMessageFilled,
    commentCount: "(3) Comment",
    title: "Trends shaping the logistics and transportation industry.",
    description:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.",
    link: "Read More",
    alt: "Admin img",
    alttruck: "Truck img",
  },
  {
    role: "By Admin",
    roleImg: AdminRole,
    img: ManagerRole,
    comment: TbMessageFilled,
    commentCount: "(1) Comment",
    title: "Finding the Best Freight Forwarders Near Me ",
    description:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.",
    link: "Read More",
    alt: "Manager img",
    alttruck: "Truck img",
  },
];
