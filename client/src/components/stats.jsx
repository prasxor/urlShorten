
const Stats = () => {
  return (
    <div className="grid grid-cols-3 gap-4">

      <div className="bg-[#151D2B] border border-[#344258] rounded-2xl p-5">
        <div className="w-10 h-10 bg-blue-500/10 text-[#60A5FA] rounded-xl flex items-center justify-center">
          ↗
        </div>
        <p className="text-[#B0BDD0] text-sm mt-4">
          Total Links
        </p>
        <h2 className="text-3xl font-semibold mt-1">0</h2>
      </div>

      <div className="bg-[#151D2B] border border-[#344258] rounded-2xl p-5">
        <div className="w-10 h-10 bg-emerald-500/10 text-[#65E5AE] rounded-xl flex items-center justify-center">
          ↗
        </div>
        <p className="text-[#B0BDD0] text-sm mt-4">
          Total Visits
        </p>
        <h2 className="text-3xl font-semibold mt-1">0</h2>
      </div>

      <div className="bg-[#151D2B] border border-[#344258] rounded-2xl p-5">
        <div className="w-10 h-10 bg-amber-500/10 text-[#FBC451] rounded-xl flex items-center justify-center">
          ★
        </div>
        <p className="text-[#B0BDD0] text-sm mt-4">
          Most Visited
        </p>
        <h2 className="text-xl font-semibold mt-2">—</h2>
      </div>

    </div>
  );
};

export default Stats;
