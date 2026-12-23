import { Link2, ChartNoAxesColumn, Star } from "lucide-react";

const Stats = ({ links }) => {
  const totalLinks = links.length;

  const totalVisits = links.reduce(
    (total, link) => total + link.visitedHistory.length,
    0,
  );

  const mostVisited = links.reduce((max, link) => {
    return link.visitedHistory.length > max.visitedHistory.length ? link : max;
  }, links[0]);

  return (
    <div className="grid grid-cols-3 gap-5">
      <div className="flex items-center gap-4 bg-[#151D2B] border border-[#344258] rounded-2xl p-4">
        <div className="bg-[#60A5FA]/15 text-[#60A5FA] p-4 rounded-xl">
          <Link2 size={30} />
        </div>

        <div>
          <p className="text-sm text-[#B0BDD0]">Total Links</p>
          <h2 className="text-3xl font-bold mt-1">{totalLinks}</h2>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-[#151D2B] border border-[#344258] rounded-2xl p-4">
        <div className="bg-[#60A5FA]/15 text-[#60A5FA] p-4 rounded-xl">
          <ChartNoAxesColumn size={30} />
        </div>

        <div>
          <p className="text-sm text-[#B0BDD0]">Total Visits</p>
          <h2 className="text-3xl font-bold mt-1">{totalVisits}</h2>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-[#151D2B] border border-[#344258] rounded-2xl p-4">
        <div className="bg-[#FBC451]/10 text-[#FBC451] p-4 rounded-xl">
          <Star size={30} />
        </div>

        <div className="min-w-0">
          <p className="text-sm text-[#B0BDD0]">Most Visited</p>

          <h2 className="text-2xl font-bold">{mostVisited?.shortId || "—"}</h2>

          <p className="text-sm text-[#B0BDD0]">
            {mostVisited?.visitedHistory.length || 0} visits
          </p>
        </div>
      </div>
    </div>
  );
};

export default Stats;
