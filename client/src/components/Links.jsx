import { Link2, Search } from "lucide-react";

const Links = (props) => {
  console.log(props);
  const { links, selectedId, setSelectedId } = props;
  console.log("setter", typeof setSelectedId);
  console.log(typeof selectedId);
  console.log(typeof setSelectedId);

  function truncateUrl(url, start = 30, end = 15) {
    if (url.length <= start + end + 3) return url;

    return `${url.slice(0, start)}...${url.slice(-end)}`;
  }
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
        <table className="w-full table-fixed text-left text-sm rounded-2xl">
          <thead className="sticky top-0 z-10 bg-[#1C2636] rounded-2xl">
            <tr className="text-[#B0BDD0]">
              <th className="p-4 font-medium w-5">#</th>
              <th className="p-4 font-medium w-30">Short URL</th>
              <th className="p-4 font-medium overflow-hidden flex-wrap w-120">
                Original URL
              </th>
              <th className="p-4 font-medium  w-15 text-center">Visits</th>
              <th className="p-4 font-medium  w-25 text-center">Created</th>
            </tr>
          </thead>

          <tbody>
            {[...links]
              .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
              .map((link, index) => (
                <tr
                  onClick={() => {
                    setSelectedId(link._id);
                  }}
                  key={link._id}
                  className={`bg-[#2B3B52] gap-4 rounded-2xl cursor-pointer transition-colors ${
                    selectedId === link._id
                      ? "bg-[#2B3B52]"
                      : "hover:bg-[#1C2636]"
                  }`}
                >
                  <td className="p-4">{index + 1}</td>

                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold w-20">{link.shortId}</span>
                      {/* <Copy size={16} /> */}
                    </div>
                  </td>

                  <td className="p-4" title={link.redirectUrl}>
                    <div className="flex min-w-0 items-center">
                      <span className="min-w-0 truncate">
                        {link.redirectUrl.slice(0, -15)}
                      </span>

                      <span className="shrink-0 whitespace-nowrap">
                        {link.redirectUrl.slice(-15)}
                      </span>
                    </div>
                  </td>

                  <td className="p-4 font-semibold  w-15 text-center">
                    {link.visitedHistory.length}
                  </td>

                  <td className="p-4 whitespace-nowrap  w-25 text-center">
                    {new Date(link.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}

            {/* Render your remaining URL records here */}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Links;
