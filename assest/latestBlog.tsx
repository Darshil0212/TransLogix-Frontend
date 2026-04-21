import PersonalBlog from "@/public/images/personblog.png";
import TruckBlog from "@/public/images/truckblog.png";
import TrainLatestBlog from "@/public/images/trainltsblog.png";
import MultiTruckLatestBlog from "@/public/images/multitruckltsblog.png";
import InfrontAllLatestBlog from "@/public/images/infrontofalllatestblog.png";
import ShipLatestBlog from "@/public/images/shipltsblog.png";
import DeliveryLatestBlog from "@/public/images/deliveryLtsblog.png";
import ContaienrLatestBlog from "@/public/images/containerltsblog.png";
import ShipLoadedLatestBlog from "@/public/images/shiploadedltsblog.png";
import { StaticImageData } from "next/image";

type LastestBlogSchema = {
          img : StaticImageData,
          title : string,
          link : string,
          date : string
}

export const latestBlog : LastestBlogSchema []= [
          {
                    img : TruckBlog,
                    title : "Delayed exports clog the wood pulp",
                    link : "Read More",
                    date : "May 30, 2017"
          },
          {
                    img : PersonalBlog,
                    title : "Finding the Best Freight Forwarders Near Me ",
                    link : "Read More",
                    date : "May 30, 2017"
          },
          {
                    img : TrainLatestBlog,
                    title : "Expedited Shipping: How It Works, Delivery...",
                    link : "Read More",
                    date : "May 9, 2017"
          },
          {
                    img : MultiTruckLatestBlog,
                    title : "The Impact of E-commerce Growth on ...",
                    link : "Read More",
                    date : "May 30, 2017"
          },
          {
                    img : InfrontAllLatestBlog,
                    title : "Driving Success Delivering Solutions",
                    link : "Read More",
                    date : "May 30, 2017"
          },
          {
                    img : ShipLatestBlog,
                    title : "Security measures in supply chain management.",
                    link : "Read More",
                    date : "May 9, 2017"
          },
          {
                    img : DeliveryLatestBlog,
                    title : "The future of autonomous vehicles in logistics.",
                    link : "Read More",
                    date : "May 30, 2017"
          },
          {
                    img : ContaienrLatestBlog,
                    title : "Innovations in warehouse management systems.",
                    link : "Read More",
                    date : "May 30, 2017"
          },
          {
                    img : ShipLoadedLatestBlog,
                    title : "Importance of visibility in supply chain.",
                    link : "Read More",
                    date : "May 9, 2017"
          }

];
