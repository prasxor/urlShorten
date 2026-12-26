import Form from "../Form";
import Stats from "../stats";
import Links from "../Links";
import LinkDetails from "../LinkDetails";
import { useState, useEffect } from "react";

const Home = ({ links, fetchLinks }) => {
  const [selectedId, setSelectedId] = useState(null);
  const selectedLink = links.find((link) => link._id === selectedId);

  const hasSelection = Boolean(selectedLink);
  useEffect(() => {
    if (!hasSelection) return;
    const media = window.matchMedia("(min-width: 1280px) and (min-height: 720px)");
    const previous = document.body.style.overflow;
    const sync = () => { document.body.style.overflow = media.matches ? previous : "hidden"; };
    const close = (event) => { if (event.key === "Escape") setSelectedId(null); };
    sync();
    media.addEventListener("change", sync);
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = previous;
      media.removeEventListener("change", sync);
      window.removeEventListener("keydown", close);
    };
  }, [hasSelection]);

  return (
    <main className="flex-1 min-h-0 min-w-0 flex flex-col px-3 sm:px-6 dashboard:px-12 pt-4 sm:pt-6 dashboard:pt-8 pb-6 dashboard:pb-10 dashboard:overflow-hidden">
      <div className={`grid grid-cols-1 gap-4 dashboard:gap-6 flex-1 min-h-0 ${selectedLink ? "dashboard:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]" : ""}`}>
        <div className="flex flex-col gap-4 dashboard:gap-5 min-h-0 min-w-0">
          <Form fetchLinks={fetchLinks} />
          <Stats links={links} />
          <div className="flex-1 min-h-0 min-w-0">
            <Links links={links} selectedId={selectedId} setSelectedId={setSelectedId} />
          </div>
        </div>
        {selectedLink && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 dashboard:static dashboard:z-auto dashboard:block dashboard:p-0 min-h-0 min-w-0">
            <button type="button" tabIndex={-1} aria-label="Close link details" onClick={() => setSelectedId(null)} className="absolute inset-0 bg-black/65 dashboard:hidden" />
            <div role="dialog" aria-modal="true" aria-label="Link details" className="relative w-full max-w-xl dashboard:max-w-none dashboard:h-full max-h-[92dvh] dashboard:max-h-none overflow-y-auto dashboard:overflow-hidden rounded-t-2xl sm:rounded-2xl">
              <LinkDetails key={selectedLink._id} link={selectedLink} onClose={() => setSelectedId(null)} />
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
export default Home;
