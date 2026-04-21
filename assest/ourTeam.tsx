
import CEO from "@/public/images/team/ceo.png";
import Manager from "@/public/images/team/manager.png";
import TranspotSpecialistGril from "@/public/images/team/transportspecialistgirl.png";
import TranspotSpecialistBoy from "@/public/images/team/transportspecialistboy.png";
import TranspotSpecialistGril1 from "@/public/images/team/transportspegirl1.png";
import TranspotOperator from "@/public/images/team/transpotoperator.png";
import TranspotSpecialistGril2 from "@/public/images/team/transportspecialistgirl2.png";
import TranspotSpecialistBoy2 from "@/public/images/team/transpotspecialistboy2.png";
import { StaticImageData } from "next/image";

type OurTeamSchema = {
  img: StaticImageData;
  name: string;
  role: string;
};

export const ourTeam : OurTeamSchema [] = [
  {
    img: CEO,
    name: "Arlene McCoy",
    role: "CEO of Company",
  },
  {
    img: Manager,
    name: "Jerome Bell",
    role: "Manager",
  },
  {
    img: TranspotSpecialistGril,
    name: "Darrell Steward",
    role: "Transportation Specialist",
  },
  {
    img: TranspotSpecialistBoy,
    name: "Guy Hawkins",
    role: "Transportation Specialist",
  },
  {
    img: TranspotSpecialistGril1,
    name: "Jacob Jones",
    role: "Transportation Specialist",
  },
  {
    img: TranspotOperator,
    name: "Dianne Russell",
    role: "Head of Operation",
  },
  {
    img: TranspotSpecialistGril2,
    name: "Theresa Webb",
    role: "Transportation Specialist",
  },
  {
    img: TranspotSpecialistBoy2,
    name: "Jenny Wilson",
    role: "Transportation Specialist",
  },
];
