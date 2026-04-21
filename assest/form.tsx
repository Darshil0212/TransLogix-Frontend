import { IconType } from "react-icons";
import { IoMdPerson } from "react-icons/io";
import { IoCallSharp } from "react-icons/io5";
import { IoMail } from "react-icons/io5";
import { RiContactsBook3Fill } from "react-icons/ri";

type FormSchema = {
  icon: IconType;
  filedName: string;
};
export const formData: FormSchema[] = [
  {
    icon: IoMdPerson,
    filedName: "Name*",

  },
  {
    icon: IoCallSharp,
    filedName: "Phone No*",

  },
  {
    icon: IoMail,
    filedName: "E-Mail*",

  },
  {
    icon: RiContactsBook3Fill,
    filedName: "Subject*",

  },
];
