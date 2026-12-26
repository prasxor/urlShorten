
import {
  Link2,
} from "lucide-react";

const Navbar = () => {
  return (
    <nav className="h-16 sm:h-20 w-full shrink-0 flex items-center px-4 sm:px-6 dashboard:px-12 border-b border-[#344258] bg-[#101722]">

      <div className="flex items-center gap-3">
        <Link2 size={30} className="text-[#0866FF] -rotate-45" />

        <h1 className="text-xl sm:text-2xl font-bold">
          Short<span className="text-[#0866FF]">URL</span>
        </h1>
      </div>

      {/* <ul className="flex items-center gap-6 text-sm font-medium">
        <li className="flex items-center gap-3 bg-[#2B3B52] px-5 py-3 rounded-xl">
          <LayoutGrid size={19} />
          Dashboard
        </li> */}
{/* 
        <li className="flex items-center gap-3 px-4 py-3">
          <Link2 size={19} />
          All Links
        </li>

        <li className="flex items-center gap-3 px-4 py-3">
          <ChartNoAxesColumn size={19} />
          Analytics
        </li> */}
      {/* </ul> */}

      {/* <div className="flex justify-end border w-full items-center">
        <button className="w-11 h-11 rounded-full border border-[#344258] flex items-center justify-center">
          <UserRound size={22} />
        </button>
      </div> */}

    </nav>
  );
};

export default Navbar;
