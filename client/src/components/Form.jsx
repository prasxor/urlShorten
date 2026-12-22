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
      className="flex gap-2 border rounded-2xl w-full h-full flex-col"
    >
      <div className="flex flex-row gap-2 border rounded-2xl w-full h-17">
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          className="border rounded px-3 py-2 w-[80%]"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-5 rounded-2xl w-50"
        >
          Shorten URL
        </button>
      </div>

      <div className="flex gap-2 border rounded-2xl w-full h-17 flex-col items-start py-5 justify-center">
        {error && <p className="text-red-500">{error}</p>}
        {shortId && (
          <p className="text-amber-50">
            🟢 Short URL Generated: <span>http://localhost:8000/{shortId}</span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Form;
