import { StaticImageData } from "next/image"
import PeopleWork from "@/public/images/workprocess/workpeople.png"
import TranspotWork from "@/public/images/workprocess/transpotdelivery.png"
import DeliveryWork from "@/public/images/workprocess/deliveryhandtohand.png"
type WorkProcessSchema = {
    img : StaticImageData,
    processCount : number,
    title : string,
    alt : string,
    description : string
}
export const workprocess : WorkProcessSchema [] = [
    {
        img : PeopleWork,
        processCount : 1,
        alt : "People image",
        title : "Receive Packages",
        description : "Solutation Air freight service deliver to know ledge & opportunity to optimize Logisco Air freight service deliver to know ledge and opportunity to optimize."
    },
    {
        img : TranspotWork,
        processCount : 2,
        alt : "Transpotwork image",
        title : "Transport Packages",
        description : "Solutation Air freight service deliver to know ledge & opportunity to optimize Logisco Air freight service deliver to know ledge and opportunity to optimize."
    },
    {
        img : DeliveryWork,
        processCount : 3,
        alt : "Deliverywork image",
        title : "Deliver Packages",
        description : "Solutation Air freight service deliver to know ledge & opportunity to optimize Logisco Air freight service deliver to know ledge and opportunity to optimize."
    }
]
