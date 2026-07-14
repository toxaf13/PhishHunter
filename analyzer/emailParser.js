const { simpleParser } = require("mailparser");
const fs = require("fs");


async function parseEmail(filePath) {

    const email = fs.readFileSync(filePath);

    const parsed = await simpleParser(email);


    return {
        from: parsed.from?.text || "Unknown",
        to: parsed.to?.text || "Unknown",
        subject: parsed.subject || "No subject",
        date: parsed.date || "No date",
        text: parsed.text || "",
        html: parsed.html || "",
        attachments: parsed.attachments.map(file => ({
            filename: file.filename,
            contentType: file.contentType,
            size: file.size
        }))
    };

}


module.exports = parseEmail;