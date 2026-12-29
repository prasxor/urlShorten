import { useState } from "react";
import { Link2, ArrowRight, Copy, CircleCheck, Check } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

const Form = ({ fetchLinks }) => {
  const [url, setUrl] = useState("");
  const [shortId, setShortId] = useState(null);
  const [error, setError] = useState(null);

  const [copied, setCopied] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setShortId(data.id);
      setUrl("");

      await fetchLinks();
      
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`${API_URL}/${shortId}`);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#151D2B] border border-[#344258] rounded-2xl overflow-hidden"
    >
      {/* URL Input */}
      <div className="shrink-0 grid grid-cols-[auto_minmax(0,1fr)] sm:flex sm:items-center gap-3 p-3 sm:p-4">
        <div className="p-2.5 sm:p-3 rounded-xl bg-[#1C2636] border border-[#344258]">
          <Link2 size={22} aria-hidden="true" />
        </div>

        <input
          type="url"
          name="url"
          aria-label="Long URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste your long URL here..."
          className="w-full flex-1 min-w-0 bg-transparent text-base outline-none placeholder:text-[#B0BDD0]"
        />

        <button
          type="submit"
          className="col-span-2 flex justify-center items-center gap-2 bg-[#0054DB] hover:bg-[#0048C2] text-white px-5 py-3 rounded-xl font-semibold whitespace-nowrap"
        >
          Shorten URL
          <ArrowRight size={19} />
        </button>
      </div>

      {/* Generated URL */}
      <div className="min-h-16 grid grid-cols-[auto_minmax(0,1fr)] dashboard:flex dashboard:items-center gap-2 sm:gap-3 px-3 sm:px-4 py-3 border-t border-[#344258] bg-[#65E5AE]/5">
        {error ? (
          <p className="col-span-2 text-red-400 break-all">{error}</p>
        ) : (
          <>
            <CircleCheck size={26} className="text-[#65E5AE] shrink-0" />

            <span className="font-medium text-sm self-center">
              Short URL Generated:
            </span>

            <div className="col-span-2 flex flex-1 min-w-0 items-center justify-between gap-3 border border-[#344258] bg-[#0D131E] rounded-xl px-4 py-2">
              <span className="truncate font-semibold text-green-500">
                {shortId
                  ? `${API_URL}/${shortId}`
                  : "Click on generate URL"}
              </span>

              <button
                type="button"
                onClick={handleCopy}
                disabled={!shortId}
                title={copied ? "Copied!" : "Copy URL"}
                aria-label={copied ? "Copied!" : "Copy URL"}
                className="shrink-0 cursor-pointer transition-colors min-h-11 min-w-11 flex items-center justify-center disabled:opacity-40"
              >
                {copied ? (
                  <Check size={20} className="text-[#65E5AE]" />
                ) : (
                  <Copy size={20} className="text-[#B0BDD0]" />
                )}

              </button>
            </div>
          </>
        )}
      </div>
    </form>
  );
};

export default Form;
