import Form from "../Form";
import Stats from "../Stats";
import Links from "../Links";
import LinkDetails from "../LinkDetails";
import { useState } from "react";

const Home = ({ links, fetchLinks }) => {
  const [selectedId, setSelectedId] = useState(null);

  const selectedLink = links.find((link) => link._id === selectedId);

  console.log(typeof selectedId);
  console.log(typeof setSelectedId);
  console.log(typeof selectedLink);
  console.log("UPDATED HOME COMPONENT");
  console.log("Setter:", typeof setSelectedId);

  return (
    <main className="flex-1 min-h-0 flex flex-col px-12 pt-8 pb-10 gap-8 overflow-hidden">
      {/* Heading */}
      {/* <div className="shrink-0">
        <h1 className="text-4xl font-bold tracking-tight">
          Shorten, Manage & Track URLs
        </h1>

        <p className="text-[#B0BDD0] text-lg mt-3">
          Create short links, view details, and track every
          visit — all in one place.
        </p>
      </div> */}

      {/* Main Dashboard */}
      <div
        className={`grid gap-6 flex-1 min-h-0 ${
          selectedLink ? "grid-cols-[1.8fr_1fr]" : "grid-cols-1"
        }`}
      >
        {" "}
        {/* Left Column */}
        <div className="flex flex-col gap-5 min-h-0 min-w-0">
          <div className="shrink-0">
            <Form fetchLinks={fetchLinks} />
          </div>

          <div className="shrink-0">
            <Stats links={links} />
          </div>

          <div className="flex-1 min-h-0">
            <Links
              links={links}
              selectedId={selectedId}
              setSelectedId={setSelectedId}
            />
          </div>
        </div>
        {/* Right Column */}
        {selectedLink && (
          <div className="min-h-0 min-w-0">
            <LinkDetails
              key={selectedLink._id}
              link={selectedLink}
              onClose={() => setSelectedId(null)}
            />
          </div>
        )}
      </div>
    </main>
  );
};

export default Home;
