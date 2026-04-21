import CommonHero from "@/components/ui/commonHero/CommonHero";
import TruckAbout from "@/public/images/truckabout.png";
import WhyChoose from "@/components/ui/about us/WhyChoose";
import Achievement from "@/components/ui/about us/Achievement";
import Partner from "@/components/ui/about us/Partner";
import WorkProcess from "@/components/ui/about us/WorkProcess";
const AboutPage = () => {
  return (
    <div>
      <CommonHero image={TruckAbout} title={"About Us"} />
      <div className="container my-20 mx-auto px-0 md:px-4 xl:px-16 ">
        <WhyChoose/>
      </div>
      <Achievement/>
      <div className="container my-20 mx-auto px-0 md:px-4 xl:px-16">
        <Partner/>
        <WorkProcess/>
      </div>
    </div>
  );
};

export default AboutPage;
