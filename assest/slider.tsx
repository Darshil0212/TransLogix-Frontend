import ShipImg from "@/public/images/ship.png";
import TruckImg from "@/public/images/truck.png";
import TrainImg from "@/public/images/train.png";
import PlainImg from "@/public/images/plain.png";
import WareHouseImg from "@/public/images/warehouse.png";
import AutomatedImg from "@/public/images/autoloaded.png";
import ShipSvgImg from "@/public/svg/shipsvg.svg";
import TruckSvgImg from "@/public/svg/trucksvg.svg";
import TrainSvgImg from "@/public/svg/trainsvg.svg";
import PlainSvgImg from "@/public/svg/plainsvg.svg";
import WareHouseSvgImg from "@/public/svg/warehouse.svg";
import AutomatedSvgImg from "@/public/svg/automatedsvg.svg";
import { IconType } from "react-icons";
import { StaticImageData } from "next/image";

type SliderSchema = {
    title : string,
    description:string,
    linkTitle : string,
    imgSrc : StaticImageData,
    svgSrc : StaticImageData
}
export const slider:SliderSchema[] = [
  {
    title: "Maritime Transportation",
    description:
      "Since launching in January 2012, our Assets Under Management ....",
    linkTitle: "Read More",
    imgSrc: ShipImg,
    svgSrc: ShipSvgImg,
  },
  {
    title: "Land Freight transportation",
    description:
      "Since launching in January 2012, our Assets Under Management ....",
    linkTitle: "Read More",
    imgSrc: TruckImg,
    svgSrc: TruckSvgImg,
  },
  {
    title: "Rail Freight transportation",
    description:
      "Since launching in January 2012, our Assets Under Management ....",
    linkTitle: "Read More",
    imgSrc: TrainImg,
    svgSrc: TrainSvgImg,
  },
  {
    title: "Air freight transportation",
    description:
      "Since launching in January 2012, our Assets Under Management ....",
    linkTitle: "Read More",
    imgSrc: PlainImg,
    svgSrc: PlainSvgImg,
  },
  {
    title: "Agile warehouse Facility",
    description:
      "Since launching in January 2012, our Assets Under Management ....",
    linkTitle: "Read More",
    imgSrc: WareHouseImg,
    svgSrc: WareHouseSvgImg,
  },
  {
    title: "Automated Forklifting",
    description:
      "Since launching in January 2012, our Assets Under Management ....",
    linkTitle: "Read More",
    imgSrc: AutomatedImg,
    svgSrc: AutomatedSvgImg,
  },
];
