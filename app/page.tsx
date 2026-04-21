import HeroSection from "@/components/ui/Home/HeroSection";
import HomeService from "@/components/ui/Home/HomeService";
import HomeOurService from "@/components/ui/Home/HomeOurService";
import HomeAbout from "@/components/ui/Home/HomeAbout"
import HomeBlog from "@/components/ui/Home/HomeBlog";
import HomeTestimonial from "@/components/ui/Home/HomeTestimonial";
import HomeNewslatter from "@/components/ui/Home/HomeNewslatter";

const Home = () => {
  return (
    <>
      <HeroSection />
    <div className="flex gap-11 flex-col container mx-auto">
      <HomeService />
      <HomeOurService />
      <HomeAbout/>
      <HomeBlog/>
      <HomeTestimonial/>
      <HomeNewslatter/>
    </div>
    </>
  )
}
export default Home;