const admin = require("../middleware/admin");
const auth = require("../middleware/auth");
const Company = require("../models/Company");
const express = require("express");

const router =
  express.Router();

router.get(
  "/company",
  auth,
  async (req, res) => {

    const company =
      await Company.findById(
        req.user.companyId
      );

    const response = {
      _id: company._id,
      name: company.name,
      createdAt:
        company.createdAt,
    };

    if (
      req.user.role ===
      "ADMIN"
    ) {

      response.companyCode =
        company.companyCode;

    }

    res.json(response);

  }
);

router.put(
  "/company",
  auth,
  admin,
  async (req, res) => {

    const company =
      await Company.findByIdAndUpdate(
        req.user.companyId,
        {
          name:
            req.body.name,
        },
        {
          new: true,
        }
      );

    res.json(company);

  }
);


module.exports =
  router;