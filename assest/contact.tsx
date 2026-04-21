import { IconType } from "react-icons";
import { MdEmail } from "react-icons/md";
import { MdLocationOn } from "react-icons/md";
import { MdCall } from "react-icons/md";

type ContactInfoSchema = {
    icon : IconType,
    title : string,
    addressInfo : string,
    addressanother : string,
}
export const ContactInfo : ContactInfoSchema []   = [
    {
        icon : MdEmail,
        title : "Send Us Mail",
        addressInfo : "logistic@gmail.com",
        addressanother : "solutions@gmail.com",
    },
    {
        icon : MdCall,
        title : "Call Us Anytime",
        addressInfo : "808.555.0111",
        addressanother : "225.555.0118",
    },
    {
        icon : MdLocationOn,
        title : "Address",
        addressInfo : "4517 Washington Ave. ",
        addressanother : "Manchester, Kentucky 39495",
    }
]