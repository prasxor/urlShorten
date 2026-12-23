
const Navbar = () => {
  return (
    <nav className="h-20 w-full bg-[#151D2B] border-b border-[#344258] px-10 flex items-center justify-between">

      <div className="flex items-center gap-3">
        <div className="bg-[#0866FF] w-10 h-10 rounded-xl flex items-center justify-center text-white text-2xl">
          ↗
        </div>

        <h1 className="text-[#F5F7FA] text-2xl font-bold">
          Short<span className="text-[#60A5FA]">URL</span>
        </h1>
      </div>

      <ul className="flex items-center gap-10 text-[#B0BDD0] font-medium">
        <li className="text-[#60A5FA] cursor-pointer">
          Dashboard
        </li>
        <li className="hover:text-white cursor-pointer">
          All Links
        </li>
        <li className="hover:text-white cursor-pointer">
          Analytics
        </li>
      </ul>

      <div className="w-10 h-10 rounded-xl border border-[#344258] flex items-center justify-center text-[#B0BDD0]">
        ☾
      </div>

    </nav>
  );
};

export default Navbar;
