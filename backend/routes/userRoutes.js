const express = require("express");

const router =
  express.Router();

const auth =
  require("../middleware/auth");

const admin =
  require("../middleware/admin");

const User =
  require("../models/User");

const bcrypt =
  require("bcryptjs");

router.get(
  "/",
  auth,
  admin,
  async (req, res) => {

    try {

      const users =
        await User.find({

          companyId:
            req.user.companyId,

        })
        .select(
          "-password"
        )
        .sort({
          createdAt: -1,
        });

      res.json(users);

    } catch {

      res.status(500).json({
        message:
          "Failed to fetch users",
      });

    }

  }
);

router.delete(
  "/:userId",
  auth,
  admin,
  async (req, res) => {

    try {

      const user =
        await User.findOne({

          _id:
            req.params.userId,

          companyId:
            req.user.companyId,

        });

      if (!user) {

        return res
          .status(404)
          .json({
            message:
              "User not found",
          });

      }

      if (
        user.role ===
        "ADMIN"
      ) {

        return res
          .status(400)
          .json({
            message:
              "Cannot delete admin",
          });

      }

      await User.deleteOne({
        _id: user._id,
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

module.exports =
  router;