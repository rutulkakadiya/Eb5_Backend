const express = require("express");
const route = express.Router();
const ctl = require("../controllers/sendMailCtl")

//hero section
route.post("/roadmap", ctl.eb5Roadmap);
route.post("/newsletter", ctl.newsletter);


//live chat right side
route.post("/liveChat", ctl.liveChat);
route.post("/email-consultation", ctl.emailConsultation);

route.post("/eligibility",ctl.eligibilityMail);
route.post("/download-guide",ctl.downloadGuideMail);
route.post("/contact",ctl.contactUsMail);

module.exports = route;