
const LinkDetails = () => {
  return (
    <section className="bg-[#151D2B] border border-[#344258] rounded-2xl h-full">

      <div className="flex items-center justify-between p-6 border-b border-[#344258]">
        <h2 className="text-xl font-semibold">Link Details</h2>
        <span className="text-[#B0BDD0]">↗</span>
      </div>

      <div className="p-6 flex flex-col gap-6">

        <div>
          <p className="text-[#B0BDD0] text-sm mb-2">
            Short URL
          </p>

          <div className="flex items-center justify-between gap-3 bg-[#0D131E] border border-[#344258] rounded-xl p-3">
            <span className="text-[#60A5FA] text-sm break-all">
              localhost:8000/zRAE1bUn
            </span>
            <button className="text-[#B0BDD0] text-sm">
              Copy
            </button>
          </div>
        </div>

        <div>
          <p className="text-[#B0BDD0] text-sm mb-2">
            Original URL
          </p>
          <div className="bg-[#0D131E] border border-[#344258] rounded-xl p-3">
            https://facebook.in
          </div>
        </div>

        <div>
          <p className="text-[#B0BDD0] text-sm mb-2">
            Document ID
          </p>
          <p className="font-mono text-sm break-all">
            6b2a78a48913ad30eb7d4ad2
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#1C2636] rounded-xl p-4">
            <p className="text-[#B0BDD0] text-sm">Short ID</p>
            <p className="font-semibold mt-2">zRAE1bUn</p>
          </div>

          <div className="bg-[#1C2636] rounded-xl p-4">
            <p className="text-[#B0BDD0] text-sm">Total Visits</p>
            <p className="font-semibold text-[#60A5FA] mt-2">1</p>
          </div>
        </div>

        <div className="border-t border-[#344258] pt-5">
          <h3 className="font-semibold mb-4">
            Visit History
          </h3>

          <div className="flex items-center justify-between gap-3 py-3 border-b border-[#344258] text-sm">
            <span className="text-[#B0BDD0]">Visit #1</span>
            <span>Dec 22, 2026</span>
          </div>
        </div>

      </div>

    </section>
  );
};

export default LinkDetails;
