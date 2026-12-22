import Form from "../Form";

const Home = () => {
  return (
    <div className="flex flex-col border text-amber-50 p-10 h-auto">
      <div className="flex  h-[15%] flex-col items-flex justify-center my-10">
        <h1 className="text-[##F5F7FA] text-4xl font-bold h-full my-2">
          Shorten, Manage & Track URLs
        </h1>
        <p className="text-[#B0BDD0] text-2xl">
          Create short links, view details, and track every visit - all in one
          place
        </p>
      </div>
      <div className="w-vw border border-amber-300 h-auto flex flex-row gap-5 rounded-2xl p-5">
        <div className="border w-[55%] h-auto flex flex-col rounded-2xl p-5">
          <Form />
          <div>stats</div>
          <div>links</div>
        </div>
        <div className="w-[45%] border h-screen rounded-2xl p-5">
            link details
        </div>
      </div>
    </div>
  );
};

export default Home;
