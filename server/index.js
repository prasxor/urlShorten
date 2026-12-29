const express = require("express");
const { connectMongoDb } = require("./connection");
const cors = require("cors");

// routes
const urlRouter = require("./routes/url");

const app = express();
const PORT = process.env.PORT || 8000;

// connection
connectMongoDb(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/urlshorten")
  .then(() => {
    console.log("mongodb is connected");
  })
  .catch((err) => {
    console.log("mongodb is not connected error: ", err);
  });

// middleware
app.use(express.json());
app.use(
  cors({
    origin: [
      process.env.FRONTEND_URL,
      "http://localhost:5173",
      "http://localhost:5174",
      "http://127.0.0.1:4173",
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use("/", urlRouter);

app.listen(PORT, () => console.log(`server started on port no ${PORT}`));
