import Image from "next/image";
import TeamHero from "@/public/images/team/teamhero.png";
import CommonHero from "@/components/ui/commonHero/CommonHero";

const OurTeam = async () => {
  let data: any[] = [];

  try {
    const res = await fetch("http://localhost:3000/api/team", {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch team data");
    }

    const result = await res.json();
    console.log(result.user,"user data")
    data = result.users;
  } catch (error) {
    console.error("API Error:", error);
  }

  return (
    <div>
      <CommonHero image={TeamHero} title="Our Team" />

      <div className="container mx-auto my-20 px-4">
        <div
          className="
            grid
            grid-cols-1
            mm:grid-cols-2
            t:grid-cols-3
            l:grid-cols-4
            gap-5
          "
        >
          {data.map((item, index) => {
            console.log(item)
            return (
              <div
                key={item.id}
                className="
                bg-white
                rounded-xl
                border border-blue-200
                shadow-sm
                overflow-hidden
                flex flex-col
              "
              >
                <div className="relative w-full aspect-4/5">
                  <Image
                    src={item.img}
                    alt={item.name + "image"}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="px-3 py-3 text-center">
                  <p className="text-darkblue font-semibold text-lg leading-tight">
                    {item.name}
                  </p>
                  <p className="text-gray-500 text-sm mt-1">{item.role}</p>
                </div>
              </div>
            );
          })}
        </div>

        {data.length === 0 && (
          <p className="text-center text-gray-500 mt-10">
            No team members found.
          </p>
        )}
      </div>
    </div>
  );
};

export default OurTeam;
