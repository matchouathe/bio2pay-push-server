const { getMessaging } = require("firebase-admin/messaging");

async function sendNotification(deviceToken, title, body, data = {}) {

    const message = {
        token: deviceToken,

        notification: {
            title,
            body
        },
        android: {
            priority: "high",
            notification: {
                sound: "default"
            }
        },

        data
    };

    return await getMessaging().send(message);
}

module.exports = {
    sendNotification
};