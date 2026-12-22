import Form from "../Form";

const Home = () => {
  return (
    <div className="flex flex-col  border text-amber-50 p-10 h-vh">
      <div className="flex  h-[15%] flex-col items-flex justify-center my-10">
        <h1 className="text-[##F5F7FA] text-5xl font-bold h-full my-2">
          Shorten, Manage & Track URLs
        </h1>
        <p className="text-[#B0BDD0] text-2xl">
          Create short links, view details, and track every visit - all in one
          place
        </p>
      </div>
      <div className="border flex flex-col">
        <Form />
      </div>
    </div>
  );
};

export default Home;
