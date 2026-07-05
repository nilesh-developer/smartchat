const express =
  require("express");

const bcrypt =
  require("bcryptjs");

const jwt =
  require("jsonwebtoken");

const User =
  require("../models/User");

const Company =
  require("../models/Company");

const auth = require("../middleware/auth");

const router =
  express.Router();

router.post(
  "/register",
  async (req, res) => {

    try {

      const {
        name,
        email,
        password,
        companyName,
      } = req.body;

      const existingUser =
        await User.findOne({
          email,
        });

      if (existingUser) {
        return res.status(400).json({
          message:
            "Email already exists",
        });
      }

      const companyCode =
        Math.random()
          .toString(36)
          .substring(2, 10)
          .toUpperCase();

      const company =
        await Company.create({
          name:
            companyName,
          companyCode,
        });

      const hashedPassword =
        await bcrypt.hash(
          password,
          10
        );

      const user =
        await User.create({
          name,
          email,
          password:
            hashedPassword,
          companyId:
            company._id,
          role: "ADMIN",
        });

      const token =
        jwt.sign(
          {
            userId:
              user._id,

            companyId:
              company._id,

            role:
              user.role,
          },
          process.env.JWT_SECRET,
          {
            expiresIn: "7d",
          }
        );

      res.json({
        token,
        companyCode,
        role:
          user.role,
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        message:
          "Registration failed",
      });

    }

  }
);

router.post(
  "/join-company",
  async (req, res) => {

    try {

      const {
        name,
        email,
        password,
        companyCode,
      } = req.body;

      const company =
        await Company.findOne({
          companyCode,
        });

      if (!company) {
        return res.status(404).json({
          message:
            "Invalid company code",
        });
      }

      const existingUser =
        await User.findOne({
          email,
        });

      if (existingUser) {
        return res.status(400).json({
          message:
            "Email already exists",
        });
      }

      const hashedPassword =
        await bcrypt.hash(
          password,
          10
        );

      const user =
        await User.create({
          name,
          email,
          password:
            hashedPassword,
          companyId:
            company._id,
          role:
            "EMPLOYEE",
        });

      res.json({
        success: true,
        message:
          "Joined company successfully",
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        message:
          "Failed to join company",
      });

    }

  }
);

router.post(
  "/login",
  async (req, res) => {

    try {

      const {
        email,
        password,
      } = req.body;

      const user =
        await User.findOne({
          email,
        });

      if (!user) {
        return res.status(400).json({
          message:
            "Invalid credentials",
        });
      }

      const validPassword =
        await bcrypt.compare(
          password,
          user.password
        );

      if (!validPassword) {
        return res.status(400).json({
          message:
            "Invalid credentials",
        });
      }

      const token =
        jwt.sign(
          {
            userId: user._id,
            companyId: user.companyId,
            role: user.role,
            name: user.name,
            email: user.email,
          },
          process.env.JWT_SECRET,
          {
            expiresIn: "7d",
          }
        );

      res.json({
        token,
        role:
          user.role,
      });

    } catch (error) {

      console.error(error);

      res.status(500).json({
        message:
          "Login failed",
      });

    }

  }
);

router.get(
  "/company",
  auth,
  async (req, res) => {

    const company =
      await Company.findById(
        req.user.companyId
      );

    res.json(company);

  }
);


router.put(
  "/change-password",
  auth,
  async (req, res) => {

    try {

      const {
        currentPassword,
        newPassword,
      } = req.body;

      const user =
        await User.findById(
          req.user.userId
        );

      const valid =
        await bcrypt.compare(
          currentPassword,
          user.password
        );

      if (!valid) {

        return res
          .status(400)
          .json({
            message:
              "Current password is incorrect",
          });

      }

      const hashedPassword =
        await bcrypt.hash(
          newPassword,
          10
        );

      user.password =
        hashedPassword;

      await user.save();

      res.json({
        success: true,
        message:
          "Password updated successfully",
      });

    } catch {

      res.status(500).json({
        message:
          "Failed to update password",
      });

    }

  }
);

module.exports = router;