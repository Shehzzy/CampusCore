const express = require("express");
const app = express();
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();
require("./utils/connection");

app.use(bodyParser.json());
app.use(cors());
app.use(express.json());


app.listen(process.env.PORT, () => {
    console.log(`App is running on port ${process.env.PORT}`);
});






