const fs = require("fs");
const path = require("path");
const { initializeApp, cert } = require("firebase-admin/app");

let serviceAccount;

if (process.env.FIREBASE_SERVICE_ACCOUNT) {

    //console.log("✅ Firebase : utilisation de la variable d'environnement");

    serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);

} else {

    //console.log("✅ Firebase : utilisation du fichier firebase-key.json");

    serviceAccount = JSON.parse(
        fs.readFileSync(
            path.join(__dirname, "..", "firebase-key.json"),
            "utf8"
        )
    );

}

initializeApp({
    credential: cert(serviceAccount)
});