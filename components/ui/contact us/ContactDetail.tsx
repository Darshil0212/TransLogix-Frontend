import { ContactInfo } from '@/assest/contact';

const ContactDetail = () => {
  return (
    <div className="flex flex-col lg:flex-row gap-7 justify-center items-start lg:justify-between lg:items-stretch p-4 ">
      

      <div className="w-full h-64 sm:h-80 md:h-96 lg:h-[37rem] lg:w-[65rem]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d59511.78230380571!2d72.85068641953126!3d21.212552642187166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1767068274765!5m2!1sen!2sin"
          width="100%"
          height="100%"
          loading="eager"
          className="rounded-xl"
        ></iframe>
      </div>

  
      <div className="flex flex-col gap-4 w-full lg:w-2/8">
        {ContactInfo.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              className="bg-whitecolor border-newsborder border-2 flex flex-col gap-3 justify-center items-center px-4 sm:px-7 py-3 rounded-xl text-center"
              key={index}
            >
              <span className="bg-darkblue w-12 h-12 rounded-xl flex justify-center items-center">
                <Icon className="text-white" size={35} />
              </span>
              <p className="text-base sm:text-lg">{item.title}</p>
              <p className="text-sm sm:text-md">{item.addressInfo}</p>
              <p className="text-sm sm:text-md">{item.addressanother}</p>
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default ContactDetail;
