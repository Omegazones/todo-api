const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const router = require("./routes/todoRoutes");

const app = express();
const port = 8080;

app.use(cors());
app.use(express.json());
app.use("/todos", router);

const live_url =
  "mongodb://faithful_db:faithful10@ac-wnzjaje-shard-00-00.dsthgq5.mongodb.net:27017,ac-wnzjaje-shard-00-01.dsthgq5.mongodb.net:27017,ac-wnzjaje-shard-00-02.dsthgq5.mongodb.net:27017/?ssl=true&replicaSet=atlas-v2o2mn-shard-0&authSource=admin&appName=Cluster0";
const local_url = "mongodb://localhost:27017/userDb";

mongoose
  .connect(live_url)
  .then(() => console.log("mongoDB connected"))
  .catch((err) => console.error("connection error ", err));

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.listen(port, () => {
  console.log(`server listening on https://localhost:${port}`);
});
