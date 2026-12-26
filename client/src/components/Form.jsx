import { useState } from "react";
import { Link2, ArrowRight, Copy, CircleCheck, Check } from "lucide-react";

const Form = ({ fetchLinks }) => {
  const [url, setUrl] = useState("");
  const [shortId, setShortId] = useState(null);
  const [error, setError] = useState(null);

  const [copied, setCopied] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    try {
      const res = await fetch("http://localhost:8000", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setShortId(data.id);
      setUrl("");

      await fetchLinks();
      console.log(typeof fetchLinks);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`http://localhost:8000/${shortId}`);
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
      <div className="flex items-center gap-4 p-4">
        <div className="p-3 rounded-xl bg-[#1C2636] border border-[#344258]">
          <Link2 size={22} />
        </div>

        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste your long URL here..."
          className="flex-1 min-w-0 bg-transparent outline-none placeholder:text-[#B0BDD0]"
        />

        <button
          type="submit"
          className="flex items-center gap-2 bg-[#0866FF] hover:bg-[#0054DB] px-5 py-3 rounded-xl font-semibold whitespace-nowrap"
        >
          Shorten URL
          <ArrowRight size={19} />
        </button>
      </div>

      {/* Generated URL */}
      <div className="min-h-16 flex items-center gap-4 px-4 py-3 border-t border-[#344258] bg-[#65E5AE]/5">
        {error ? (
          <p className="text-red-400">{error}</p>
        ) : (
          <>
            <CircleCheck size={26} className="text-[#65E5AE] shrink-0" />

            <span className="font-medium text-sm whitespace-nowrap">
              Short URL Generated:
            </span>

            <div className="flex flex-1 min-w-0 items-center justify-between gap-3 border border-[#344258] bg-[#0D131E] rounded-xl px-4 py-2">
              <span className="truncate font-semibold text-green-500">
                {shortId
                  ? `http://localhost:8000/${shortId}`
                  : "Click on generate URL"}
              </span>

              <button
                type="button"
                onClick={handleCopy}
                disabled={!shortId}
                title={copied ? "Copied!" : "Copy URL"}
                className="shrink-0 cursor-pointer transition-colors"
              >
                {copied ? (
                  <Check size={20} className="text-[#65E5AE]" />
                ) : (
                  <Copy size={20} className="text-[#B0BDD0]" />
                )}
                <span
                  className="absolute bottom-full left-1/2
    -translate-x-1/2 mb-2 px-3 py-1.5
    bg-[#2B3B52] text-white text-xs rounded-lg
    whitespace-nowrap opacity-0 group-hover:opacity-100
    transition-opacity duration-150 pointer-events-none"
                >
                  {copied ? "Copied!" : "Copy URL"}
                </span>
              </button>
            </div>
          </>
        )}
      </div>
    </form>
  );
};

export default Form;
