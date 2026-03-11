const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(bodyParser.json());

const libraryRoutes = require("./routes/library");

app.use("/api", libraryRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});