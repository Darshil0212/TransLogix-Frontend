import CommonHero from "@/components/ui/commonHero/CommonHero";
import ServiceMainImg from "@/public/images/serviceship.png";
import ServiceSliderBar from "../../../components/ui/specificService/ServiceSliderBar";
import ServicesInfo from "../../../components/ui/specificService/ServicesInfo";

type SpecificServicesSchema = {
  params : {
    slug : string
  }
}
const SpecificServices = async ({ params } : SpecificServicesSchema) => {
  const title1 = (await params).slug;
  console.log(title1)
  return (
    <div>
      <CommonHero image={ServiceMainImg} title={"Our services"} />
      <div className="container my-20 mx-auto flex flex-col gap-9 px-6 lg:flex-row lg:justify-start lg:items-start justify-center items-center ">
        <ServiceSliderBar/>
        <ServicesInfo params={title1}/>
      </div>
    </div>
  );
};

export default SpecificServices;
