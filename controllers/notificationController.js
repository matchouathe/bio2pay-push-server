const firebaseService = require("../services/firebaseService");

async function send(req, res) {

    try {

        const {
            deviceToken,
            title,
            message,
            data
        } = req.body;

        // Validation du deviceToken
        if (!deviceToken || deviceToken.trim() === "") {
            return res.status(400).json({
                success: false,
                message: "deviceToken is required."
            });
        }

        // Validation du titre
        if (!title || title.trim() === "") {
            return res.status(400).json({
                success: false,
                message: "title is required."
            });
        }

        // // Validation du message
        // if (!message || message.trim() === "") {
        //     return res.status(400).json({
        //         success: false,
        //         message: "message is required."
        //     });
        // }

        const firebaseResponse = await firebaseService.sendNotification(
            deviceToken,
            title,
            message,
            data || {}
        );

        return res.status(200).json({
            success: true,
            firebaseResponse
        });

    } catch (err) {

        console.error(err);

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

}

module.exports = {
    send
};