import { GoArrowLeft, GoArrowRight } from "react-icons/go";
export default function Pagination() {
  const pages = [1, 2, 3, 4];
  const activePage = 1;

  return (
    <div className="flex items-center gap-4 justify-center my-10">
      <button className="text-blue-700 hover:text-blue-900">
        <GoArrowLeft size={22} />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          className={`w-10 h-10 flex items-center justify-center rounded-full font-medium transition
            ${
              activePage === page
                ? "bg-darkblue text-white"
                : "text-darkblue hover:bg-blue-100"
            }`}
        >
          {page}
        </button>
      ))}

      <button className="text-darkblue hover:text-blue-900">
        <GoArrowRight size={22} />
      </button>
    </div>
  );
}
