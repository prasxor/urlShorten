import { Link2, Search, ChevronRight } from "lucide-react";

const Links = ({ links, selectedId, setSelectedId }) => {
  const sortedLinks = [...links].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const urlParts = (url) => (
    <span className="flex min-w-0 overflow-hidden items-center" title={url}>
      <span className="min-w-0 truncate">{url.slice(0, -15)}</span>
      <span className="shrink-0 max-w-[65%] truncate whitespace-nowrap">{url.slice(-15)}</span>
    </span>
  );

  return (
    <section className="dashboard:h-full min-h-0 min-w-0 flex flex-col bg-[#151D2B] border border-[#344258] rounded-2xl overflow-hidden">
      <div className="shrink-0 flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-5 gap-3">
        <div className="flex items-center gap-3">
          <Link2 size={24} className="text-[#60A5FA] shrink-0" aria-hidden="true" />
          <h2 className="text-lg sm:text-xl font-semibold">Your Links</h2>
        </div>
        <div className="flex items-center gap-3 bg-[#0D131E] border border-[#344258] rounded-xl px-3 py-2.5 min-w-0 sm:w-64">
          <Search size={18} className="text-[#B0BDD0] shrink-0" />
          <input type="search" name="link-search" placeholder="Search by ID or URL..." aria-label="Search links" className="bg-transparent outline-none text-base min-w-0 w-full" />
        </div>
      </div>
      {sortedLinks.length === 0 && <p className="p-6 text-center text-[#B0BDD0]">No links available.</p>}
      {/* Small-screen list: the same data and selection handler as the table. */}
      <div className="md:hidden px-3 pb-3 space-y-2">
        {sortedLinks.map((link) => (
          <button type="button" key={link._id} onClick={() => setSelectedId(link._id)} aria-pressed={selectedId === link._id} className={`w-full min-w-0 rounded-xl border p-3 text-left ${selectedId === link._id ? "bg-[#2B3B52] border-[#60A5FA]" : "bg-[#1C2636] border-[#344258]"}`}>
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-semibold text-[#60A5FA] truncate">{link.shortId}</span>
              <ChevronRight size={18} className="shrink-0 text-[#B0BDD0]" />
            </div>
            <div className="text-sm text-[#F5F7FA] min-w-0">{urlParts(link.redirectUrl)}</div>
            <div className="flex flex-wrap justify-between gap-2 mt-3 text-xs text-[#B0BDD0]">
              <span>{link.visitedHistory.length} visits</span>
              <span>{new Date(link.createdAt).toLocaleDateString()}</span>
            </div>
          </button>
        ))}
      </div>
      {/* Larger-screen table, independently scrollable in desktop dashboard. */}
      <div className="hidden md:block dashboard:flex-1 min-h-0 overflow-auto px-3 sm:px-4 pb-4">
        <table className="w-full table-fixed text-left text-sm min-w-[570px]">
          <thead className="sticky top-0 z-10 bg-[#1C2636]">
            <tr className="text-[#B0BDD0]">
              <th className="p-3 font-medium w-10">#</th>
              <th className="p-3 font-medium w-28">Short URL</th>
              <th className="p-3 font-medium">Original URL</th>
              <th className="p-3 font-medium w-16 text-center">Visits</th>
              <th className="p-3 font-medium w-28 text-center">Created</th>
            </tr>
          </thead>
          <tbody>
            {sortedLinks.map((link, index) => (
              <tr key={link._id} onClick={() => setSelectedId(link._id)} className={`border-b border-[#344258] cursor-pointer transition-colors ${selectedId === link._id ? "bg-[#2B3B52]" : "hover:bg-[#1C2636]"}`}>
                <td className="p-3">{index + 1}</td>
                <td className="p-3"><button type="button" aria-pressed={selectedId === link._id} onClick={(event) => { event.stopPropagation(); setSelectedId(link._id); }} className="max-w-full truncate font-semibold text-left hover:text-[#60A5FA]">{link.shortId}</button></td>
                <td className="p-3">{urlParts(link.redirectUrl)}</td>
                <td className="p-3 font-semibold text-center">{link.visitedHistory.length}</td>
                <td className="p-3 whitespace-nowrap text-center">{new Date(link.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
export default Links;
