const express = require("express");
const multer = require("multer");
const parseEmail = require("./analyzer/emailParser");
const calculateRisk = require("./analyzer/riskScore");
const app = express();

const upload = multer({
    dest: "uploads/"
});


app.get("/", (req, res) => {
    res.send("PhishHunter SOC Tool is running");
});


app.post("/analyze", upload.single("email"), async (req, res) => {

    if (!req.file) {
        return res.status(400).json({
            error: "No email file uploaded"
        });
    }


    try {

    const analysis = await parseEmail(req.file.path);

const risk = calculateRisk(analysis);


    res.json({
        message: "Email analyzed",
        result: {
    email: analysis,
    risk: risk
}
    });


} catch(error) {

    res.status(500).json({
        error: error.message
    });

}

});


app.listen(3000, () => {
    console.log("PhishHunter running on port 3000");
});