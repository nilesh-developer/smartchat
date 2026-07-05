const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const Document =
    require("../models/Document");

const Chat =
    require("../models/Chat");

const User =
    require("../models/User");

router.get(
    "/stats",
    auth,
    async (req, res) => {

        try {

            const companyId =
                req.user.companyId;

            const documents =
                await Document
                    .countDocuments({
                        companyId:
                            req.user.companyId,
                    });

            const chats =
                await Chat
                    .countDocuments({
                        companyId:
                            req.user.companyId,
                    });

            const users =
                await User
                    .countDocuments({
                        companyId:
                            req.user.companyId,
                    });

            res.json({
                documents,
                chats,
                users,
            });

        } catch (error) {

            res.status(500).json({
                message:
                    "Failed to fetch stats",
            });

        }

    }
);

module.exports = router;