const router = require("express").Router();
const axios = require("axios");

const auth = require("../middleware/auth");
const Chat = require("../models/Chat");


// ----------------------------------
// Create New Chat
// POST /api/chats
// ----------------------------------
router.post("/", auth, async (req, res) => {
    try {
        const chat = await Chat.create({
            companyId: req.user.companyId,
            userId: req.user.userId,
        });

        res.json(chat);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to create chat",
        });
    }
});


// ----------------------------------
// Send Message
// POST /api/chats/:chatId/message
// ----------------------------------
router.post(
    "/:chatId/message",
    auth,
    async (req, res) => {
        try {
            const { question } = req.body;

            if (!question) {
                return res.status(400).json({
                    message: "Question is required",
                });
            }

            const chat = await Chat.findOne({
                _id: req.params.chatId,
                companyId: req.user.companyId,
                userId: req.user.userId,
            });

            if (!chat) {
                return res.status(404).json({
                    message: "Chat not found",
                });
            }

            chat.messages.push({
                role: "user",
                content: question,
            });

            const recentMessages =
                chat.messages.slice(-10);

            const flaskResponse =
                await axios.post(
                    `${process.env.AI_SERVICE_URL}/chat`,
                    {
                        companyId:
                            req.user.companyId,

                        question,

                        history:
                            recentMessages,
                    }
                );

            const answer =
                flaskResponse.data.answer;

            chat.messages.push({
                role: "assistant",
                content: answer,
            });

            if (
                chat.title === "New Chat"
            ) {
                chat.title =
                    question.substring(0, 50);
            }

            await chat.save();

            res.json(chat);

        } catch (error) {

            console.error(
                error.response?.data ||
                error.message
            );

            res.status(500).json({
                message:
                    "Failed to send message",
            });

        }
    }
);


// ----------------------------------
// Get All Chats
// GET /api/chats
// ----------------------------------
router.get("/", auth, async (req, res) => {
    try {

        const chats =
            await Chat.find({
                companyId:
                    req.user.companyId,

                userId:
                    req.user.userId,
            })
                .select(
                    "title createdAt updatedAt"
                )
                .sort({
                    updatedAt: -1,
                });

        res.json(chats);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message:
                "Failed to fetch chats",
        });

    }
});


// ----------------------------------
// Get Single Chat
// GET /api/chats/:chatId
// ----------------------------------
router.get(
    "/:chatId",
    auth,
    async (req, res) => {

        try {

            const chat =
                await Chat.findOne({
                    _id:
                        req.params.chatId,

                    companyId:
                        req.user.companyId,

                    userId:
                        req.user.userId,
                });

            if (!chat) {
                return res.status(404).json({
                    message:
                        "Chat not found",
                });
            }

            res.json(chat);

        } catch (error) {

            console.error(error);

            res.status(500).json({
                message:
                    "Failed to fetch chat",
            });

        }

    }
);

router.delete(
  "/:chatId",
  auth,
  async (req, res) => {

    try {

      const chat =
        await Chat.findOne({
          _id: req.params.chatId,
          companyId:
            req.user.companyId,
        });

      if (!chat) {

        return res
          .status(404)
          .json({
            message:
              "Chat not found",
          });

      }

      await Chat.deleteOne({
        _id: chat._id,
      });

      res.json({
        success: true,
      });

    } catch {

      res.status(500).json({
        message:
          "Delete failed",
      });

    }

  }
);

module.exports = router;