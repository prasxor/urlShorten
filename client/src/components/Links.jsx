
import { Link2, Search, Copy, History, Pencil } from "lucide-react";

const Links = () => {
  return (
    <section className="h-full min-h-0 flex flex-col bg-[#151D2B] border border-[#344258] rounded-2xl overflow-hidden">

      {/* Fixed Heading */}
      <div className="shrink-0 flex items-center justify-between p-5 gap-4">

        <div className="flex items-center gap-3">
          <Link2 size={28} className="text-[#60A5FA]" />
          <h2 className="text-xl font-semibold">Your Links</h2>
        </div>

        <div className="flex items-center gap-3 bg-[#0D131E] border border-[#344258] rounded-xl px-4 py-3">
          <Search size={18} className="text-[#B0BDD0]" />
          <input
            type="search"
            placeholder="Search by ID or URL..."
            className="bg-transparent outline-none text-sm w-48"
          />
        </div>

      </div>

      {/* Scrollable Table */}
      <div className="flex-1 min-h-0 overflow-auto px-4 pb-4">

        <table className="w-full text-left text-sm">

          <thead className="sticky top-0 z-10 bg-[#1C2636]">
            <tr className="text-[#B0BDD0]">
              <th className="p-4 font-medium">#</th>
              <th className="p-4 font-medium">Short URL</th>
              <th className="p-4 font-medium">Original URL</th>
              <th className="p-4 font-medium">Visits</th>
              <th className="p-4 font-medium">Created</th>
              <th className="p-4 font-medium">Actions</th>
            </tr>
          </thead>

          <tbody>

            <tr className="bg-[#2B3B52]">
              <td className="p-4">1</td>

              <td className="p-4">
                <div className="flex items-center gap-3">
                  <span className="font-semibold">
                    zRAE1bUn
                  </span>
                  <Copy size={16} />
                </div>
              </td>

              <td className="p-4">https://facebook.in</td>

              <td className="p-4 font-semibold">1</td>

              <td className="p-4 whitespace-nowrap">
                22 Dec 2026
              </td>

              <td className="p-4">
                <div className="flex gap-4 text-[#B0BDD0]">
                  <History size={18} />
                  <Pencil size={18} />
                </div>
              </td>
            </tr>

            {/* Render your remaining URL records here */}

          </tbody>
        </table>

      </div>
    </section>
  );
};

export default Links;
