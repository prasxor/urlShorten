import {
  Info,
  Link2,
  Copy,
  FileText,
  MousePointer2,
  Clock,
  MonitorSmartphone,
  GlobeClock,
  Check,
  X,
} from "lucide-react";
import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const LinkDetails = ({ link, onClose }) => {
  const [copied, setCopied] = useState(null);

  if (!link) {
    return (
      <>
        {/* <p>select a link to view its details</p> */}
        {/* <p>`${console.log(link)}`</p> */}
      </>
      // console.log(link)
    );
  }

  async function handleCopy(text, type) {
    try {
      await navigator.clipboard.writeText(text);

      setCopied(type);

      setTimeout(() => setCopied(null), 2000);
    } catch (err) {
      console.error(err.message);
    }
  }

  return (
    <section className="dashboard:h-full min-h-0 min-w-0 flex flex-col bg-[#151D2B] border border-[#344258] rounded-2xl p-4 sm:p-5 dashboard:p-6 gap-4 dashboard:gap-5 dashboard:overflow-hidden">
      <button
        onClick={onClose}
        title="Close details"
        aria-label="Close details"
        type="button"
        className="cursor-pointer self-end min-h-11 min-w-11 flex items-center justify-center text-[#B0BDD0] hover:text-white"
      >
        <X size={22} />
      </button>
      <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-3">
          <Info size={26} className="text-[#B0BDD0]" />
          <h2 className="text-lg sm:text-xl font-semibold">Link Details</h2>
        </div>

        <span className="bg-[#1C2636] px-3 py-2 rounded-xl text-xs">
          ID: {link.shortId}
        </span>
      </div>

      {/* Short URL */}
      <div className="shrink-0">
        <p className="text-sm mb-2">Short URL</p>

        <div className="flex items-center gap-3 border border-[#344258] bg-[#1C2636] p-3 rounded-xl">
          <Link2 size={18} className="shrink-0" />

          <span className="flex-1 min-w-0 break-all dashboard:truncate text-sm" title={`${API_URL}/${link.shortId}`}>
            {API_URL}/{link.shortId}
          </span>

          <button
            type="button"
            aria-label="Copy URL"
            onClick={() =>
              handleCopy(API_URL + "/" + link.shortId, "short")
            }
            className="cursor-pointer shrink-0 min-h-11 min-w-11 flex items-center justify-center"
          >
            {copied === "short" ? (
              <Check size={18} className="text-[#65E5AE]" />
            ) : (
              <Copy size={18} />
            )}
          </button>
        </div>
      </div>

      {/* Original URL */}
      <div className="shrink-0">
        <p className="text-sm mb-2">Original URL</p>

        <div className="flex items-center gap-3 border border-[#344258] bg-[#1C2636] p-3 rounded-xl">
          <Link2 size={18} />

          <span className="flex-1 min-w-0 break-all dashboard:truncate" title={link.redirectUrl}>{link.redirectUrl}</span>

          <button
            type="button"
            aria-label="Copy URL"
            onClick={() => handleCopy(link.redirectUrl, "original")}
            className="cursor-pointer shrink-0 min-h-11 min-w-11 flex items-center justify-center"
          >
            {copied === "original" ? (
              <Check size={18} className="text-[#65E5AE]" />
            ) : (
              <Copy size={18} />
            )}
          </button>
        </div>
      </div>

      {/* Metadata */}
      <div className="grid grid-cols-1 min-[380px]:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] gap-2 sm:gap-4 shrink-0">
        <div className="flex items-center gap-3 bg-[#1C2636] border border-[#344258] p-3 rounded-xl min-w-0">
          <FileText size={24} className="shrink-0 text-[#B0BDD0]" />

          <div className="min-w-0">
            <p className="text-xs text-[#B0BDD0]">Document ID</p>
            <p className="text-xs break-all mt-1">{link._id}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-[#1C2636] border border-[#344258] p-3 rounded-xl">
          <MousePointer2 size={24} className="text-[#B0BDD0]" />

          <div>
            <p className="text-xs text-[#B0BDD0]">Total Visits</p>
            <p className="font-bold mt-1">{link.visitedHistory.length}</p>
          </div>
        </div>
      </div>

      {/* Visit History */}
      <div className="flex-1 min-h-0 flex flex-col border-t border-[#344258] pt-5">
        <div className="flex items-center gap-3 shrink-0 mb-3">
          <Clock size={23} className="text-[#B0BDD0]" />
          <h3 className="font-semibold">Visit History</h3>
        </div>

        <div className="dashboard:flex-1 min-h-0 dashboard:overflow-y-auto">
          <div className="flex flex-col items-center gap-4 py-4 border-[#344258]">
            {/* <span className="w-2.5 h-2.5 rounded-full flex flex-col bg-[#60A5FA]" /> */}
            {link.visitedHistory.map((visit) => (
              <div
                key={visit._id}
                className="flex w-full flex-col items-start gap-4 py-4 border-b border-[#344258]"
              >
                <div className=" w-full flex justify-start gap-3 items-center py-0 my-0">
                  {/* <span className="w-2.5 h-2.5 rounded-full bg-[#60A5FA]" /> */}
                  <GlobeClock className="shrink-0" />
                  <span className="text-sm">
                    {new Date(visit.timestamp).toLocaleString()}
                  </span>
                </div>
                <div className=" w-full flex justify-start gap-3 items-center py-0 my-0">
                  <MonitorSmartphone className="shrink-0" />
                  <span className="text-sm break-all min-w-0">{visit._id}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Render visitedHistory here */}
        </div>
      </div>
    </section>
  );
};

export default LinkDetails;
