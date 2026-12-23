import { useState } from "react";

const Form = () => {
  const [url, setUrl] = useState("");
  const [shortId, setShortId] = useState(null);
  const [error, setError] = useState(null);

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
    } catch (err) {
      setError(err.message);
    }
  }

  
return (
  <form
    onSubmit={handleSubmit}
    className="flex flex-col gap-4"
  >
    <div className="flex items-center gap-3 bg-[#151D2B] border border-[#344258] rounded-2xl p-3">

      <span className="text-[#60A5FA] text-2xl px-2">
        ↗
      </span>

      <input
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Paste your long URL here..."
        className="flex-1 min-w-0 bg-transparent text-[#F5F7FA] placeholder:text-[#B0BDD0] outline-none px-2 py-3"
      />

      <button
        type="submit"
        className="bg-[#0866FF] hover:bg-[#0054DB] transition-colors text-white font-semibold px-7 py-4 rounded-xl whitespace-nowrap"
      >
        Shorten URL →
      </button>

    </div>

    {error && (
      <div className="bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl p-4">
        {error}
      </div>
    )}

    {shortId && (
      <div className="flex items-center justify-between gap-4 bg-[#65E5AE]/5 border border-[#65E5AE]/20 rounded-xl p-4">

        <div className="flex items-center gap-3">
          <span className="text-[#65E5AE] text-xl">✓</span>

          <div>
            <p className="text-[#65E5AE] text-sm font-medium">
              Short URL Generated
            </p>

            <p className="text-[#F5F7FA] mt-1 break-all">
              http://localhost:8000/{shortId}
            </p>
          </div>
        </div>

        <button
          type="button"
          className="bg-[#1C2636] border border-[#344258] rounded-lg px-4 py-2 text-[#F5F7FA] hover:bg-[#2B3B52]"
        >
          Copy
        </button>

      </div>
    )}
  </form>
);

};

export default Form;
