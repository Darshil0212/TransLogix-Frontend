import CommonHero from "@/components/ui/commonHero/CommonHero";
import ContactUsImg from "@/public/images/contact/contactus.png";
import ContactDetail from "@/components/ui/contact us/ContactDetail";
import ContactForm from "@/components/ui/contact us/ContactForm";
const ContactPage = () => {
  return (
    <div>
      <CommonHero image={ContactUsImg} title={"Contact us"} />
      <div className="container my-20 mx-auto px-0 md:px-4 xl:px-16">
        <ContactDetail />
        <ContactForm />
      </div>
    </div>
  );
};

export default ContactPage;
