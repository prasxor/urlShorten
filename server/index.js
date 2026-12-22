const express = require("express");
const { connectMongoDb } = require("./connection");
const { connection } = require("mongoose");

// routes 
const urlRouter = require('./routes/url')

const app = express();
const PORT = 8000;

// connection
connectMongoDb('mongodb://127.0.0.1:27017/urlshorten')
.then(()=> {
    console.log("mongodb is connected");
})
.catch((err)=>{
    console.log("mongodb is not connected error: ", err);
})

// middleware 
app.use(express.json())

app.use('/',urlRouter)


app.listen(PORT, () => console.log(`server started on port no ${PORT}`));
