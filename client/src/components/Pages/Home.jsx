
import Form from "../Form";
import Stats from "../Stats";
import Links from "../Links";
import LinkDetails from "../LinkDetails";

const Home = () => {
  return (
    <main className="min-h-screen bg-[#0D131E] text-[#F5F7FA] px-10 py-10">

      <div className="max-w-[1800px] mx-auto">

        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">
            Shorten, Manage & Track URLs
          </h1>

          <p className="text-[#B0BDD0] text-lg mt-3">
            Create short links, view details, and track every
            visit — all in one place.
          </p>
        </div>

        <div className="mb-6">
          <Form />
        </div>

        <div className="mb-6">
          <Stats />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.65fr_1fr] gap-6 items-start">
          <Links />
          <LinkDetails />
        </div>

      </div>

    </main>
  );
};

export default Home;
