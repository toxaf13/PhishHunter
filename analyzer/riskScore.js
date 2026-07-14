function calculateRisk(email) {

    let score = 0;
    let reasons = [];


    const text = (
        email.subject + " " +
        email.text
    ).toLowerCase();


    const suspiciousWords = [
        "urgent",
        "verify",
        "password",
        "account",
        "suspended",
        "click here",
        "invoice"
    ];


    suspiciousWords.forEach(word => {

        if (text.includes(word)) {

            score += 10;

            reasons.push(
                `Suspicious keyword detected: ${word}`
            );

        }

    });


    if (email.attachments.length > 0) {

        score += 20;

        reasons.push(
            "Email contains attachment"
        );

    }


    const urls = email.text.match(
        /(https?:\/\/[^\s]+)/g
    );


    if (urls) {

        score += 15;

        reasons.push(
            "External URL detected"
        );

    }


    let severity = "LOW";


    if (score >= 60) {
        severity = "HIGH";
    }
    else if (score >= 30) {
        severity = "MEDIUM";
    }


    return {
        score,
        severity,
        reasons
    };

}


module.exports = calculateRisk;