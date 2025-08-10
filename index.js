require("dotenv").config();
const express = require("express");
const port = process.env.PORT || 5001;
;
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: ["http://localhost:8080", "http://192.168.1.7:8080", "https://eb5.easywayitsolutions.com","https://eb5indians.com"],

  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"],
}));
app.use(express.static('public', { extensions: ['js'], mimeType: 'application/javascript' }));


app.use(express.json());

app.use("/", require("./routes/routes"));







app.listen(port, (err) => {
  err ? console.log(err) : console.log("Server Started On Port : " + port);
})