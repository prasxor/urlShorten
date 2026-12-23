
const Links = () => {
  return (
    <section className="bg-[#151D2B] border border-[#344258] rounded-2xl overflow-hidden">

      <div className="flex items-center justify-between p-5">
        <h2 className="text-xl font-semibold">Your Links</h2>

        <input
          type="search"
          placeholder="Search links..."
          className="bg-[#0D131E] border border-[#344258] rounded-lg px-4 py-2 text-sm outline-none focus:border-[#0866FF] w-48"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">

          <thead className="bg-[#1C2636] text-[#B0BDD0]">
            <tr>
              <th className="p-4 font-medium">Short URL</th>
              <th className="p-4 font-medium">Original URL</th>
              <th className="p-4 font-medium">Visits</th>
              <th className="p-4 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-t border-[#344258] bg-[#2B3B52]/40">
              <td className="p-4 text-[#60A5FA] font-medium">
                zRAE1bUn
              </td>
              <td className="p-4 text-[#B0BDD0]">
                facebook.in
              </td>
              <td className="p-4">1</td>
              <td className="p-4 text-[#B0BDD0]">—</td>
            </tr>
          </tbody>

        </table>
      </div>

    </section>
  );
};

export default Links;
