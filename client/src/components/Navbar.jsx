
const Navbar = () => {
  return (
    <div className="border flex w-screen h-20 items-center justify-items-start text-amber-50">
      <div className="border h-full flex items-center justify-center w-[10%]">
        ShortURL
      </div>
      <div className="flex border-amber-400 border h-full items-center justify-center w-[80%]">
        <ul className="flex gap-5">
          <li>Dashboard</li>
          <li>All Links</li>
          <li>Analytics</li>
        </ul>
      </div>
       <div className="border h-full flex items-center justify-center w-[10%]">
        theme
      </div>
    </div>
  );
};

export default Navbar;
