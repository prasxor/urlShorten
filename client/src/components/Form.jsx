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
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://example.com"
        className="border rounded px-3 py-2"
      />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Shorten URL</button>

      {error && <p className="text-red-500">{error}</p>}
      {shortId && (
        <p className="text-green-600">
            short url : http://localhost:8000/{shortId}
        </p>
      )}
    </form>
  );
};

export default Form;
