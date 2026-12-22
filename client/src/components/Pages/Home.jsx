import Form from "../Form"

const Home = () => {
  return (
    <div className="flex flex-col border">
        <div className="flex border h-[10%]">
            <h1>Shorten, Manage & Track URLs</h1>
            <p>Create short links, view details, and track every visit - all in one place</p>
        </div>
        <Form/>
    </div>
  )
}

export default Home