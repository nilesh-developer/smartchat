const express = require("express");
const multer = require("multer");
const axios = require("axios");
const fs = require("fs");
const path = require("path");
const streamifier = require("streamifier");

const cloudinary = require("../services/cloudinary");

const auth = require("../middleware/auth");
const admin = require("../middleware/admin");

const Document = require("../models/Document");

const router = express.Router();


// =========================
// MULTER CONFIG
// =========================

const storage =
  multer.memoryStorage();

const upload =
  multer({

    storage,

    limits: {
      fileSize:
        20 *
        1024 *
        1024,
    },

    fileFilter: (
      req,
      file,
      cb
    ) => {

      if (
        file.mimetype !==
        "application/pdf"
      ) {

        return cb(
          new Error(
            "Only PDF files allowed"
          )
        );
      }

      cb(null, true);
    },
  });


// =========================
// GET ALL DOCUMENTS
// =========================

router.get(
  "/",
  auth,
  async (
    req,
    res
  ) => {

    try {

      const documents =
        await Document.find({

          companyId:
            req.user.companyId,

        }).sort({
          createdAt: -1,
        });

      res.json(
        documents
      );

    } catch {

      res.status(500).json({
        message:
          "Failed to fetch documents",
      });

    }

  }
);


// =========================
// GET SINGLE DOCUMENT
// =========================

router.get(
  "/:documentId",
  auth,
  async (
    req,
    res
  ) => {

    try {

      const document =
        await Document.findOne({

          _id:
            req.params
              .documentId,

          companyId:
            req.user.companyId,

        });

      if (
        !document
      ) {

        return res
          .status(404)
          .json({
            message:
              "Document not found",
          });

      }

      res.json(
        document
      );

    } catch {

      res.status(500).json({
        message:
          "Failed to fetch document",
      });

    }

  }
);


// =========================
// RECENT DOCUMENTS
// =========================

router.get(
  "/recent",
  auth,
  async (
    req,
    res
  ) => {

    try {

      const documents =
        await Document.find({

          companyId:
            req.user.companyId,

        })
          .sort({
            createdAt: -1,
          })
          .limit(5);

      res.json(
        documents
      );

    } catch {

      res.status(500).json({
        message:
          "Failed to fetch recent documents",
      });

    }

  }
);


// =========================
// SEARCH DOCUMENTS
// =========================

router.get(
  "/search",
  auth,
  async (
    req,
    res
  ) => {

    try {

      const q =
        req.query.q || "";

      const documents =
        await Document.find({

          companyId:
            req.user.companyId,

          fileName: {
            $regex: q,
            $options: "i",
          },
        });

      res.json(
        documents
      );

    } catch {

      res.status(500).json({
        message:
          "Search failed",
      });

    }

  }
);


// =========================
// UPLOAD DOCUMENT
// =========================

router.post(
  "/upload",
  auth,
  admin,
  upload.single("file"),
  async (
    req,
    res
  ) => {

    try {

      const document =
        await Document.create({

          companyId:
            req.user.companyId,

          uploadedBy:
            req.user.userId,

          fileName:
            req.file.originalname,

          filePath:
            req.file.buffer,

          status:
            "PROCESSING",
        });

      const uploadResult =
        await new Promise(
          (resolve, reject) => {

            const uploadStream =
              cloudinary.uploader.upload_stream(
                {
                  resource_type: "raw",
                  folder: "documents",
                },
                (error, result) => {

                  if (error) {
                    console.log(error);
                    reject(error);
                  } else {
                    resolve(result);
                  }
                }
              );

            streamifier
              .createReadStream(
                req.file.buffer
              )
              .pipe(uploadStream);

          }
        );

      try {

        await axios.post(
          `${process.env.AI_SERVICE_URL}/process-document`,
          {

            documentId:
              document._id.toString(),

            companyId:
              req.user.companyId,

            fileUrl:
              uploadResult.secure_url,
          }
        );

        await Document.findByIdAndUpdate(
          document._id,
          {
            filePath:
              uploadResult.secure_url,
            status:
              "COMPLETED",
          }
        );

      } catch {

        await Document.findByIdAndUpdate(
          document._id,
          {
            filePath:
              uploadResult.secure_url,
            status:
              "FAILED",
          }
        );
      }

      res.status(201).json({
        success: true,
        documentId:
          document._id,
      });

    } catch (err) {

      console.error(
        "Upload Error:",
        err
      );

      res.status(500).json({
        message: "Upload failed",
        error: err.message
      });

    }

  }
);


// =========================
// DELETE DOCUMENT
// =========================

router.delete(
  "/:documentId",
  auth,
  admin,
  async (
    req,
    res
  ) => {

    try {

      const document =
        await Document.findOne({

          _id:
            req.params
              .documentId,

          companyId:
            req.user.companyId,
        });

      if (!document) {
        return res
          .status(404)
          .json({
            message:
              "Document not found",
          });
      }

      try {
        await axios.post(
          `${process.env.AI_SERVICE_URL}/delete-document`,
          {
            documentId:
              document._id.toString(),
          }
        );
      } catch (err) {

        console.log(
          "Chunk deletion failed:",
          err.message
        );
      }

      await Document.deleteOne({
        _id:
          document._id,
      });

      res.json({
        success: true,
        message: "Document deleted successfully",
      });

    } catch {
      res.status(500).json({
        success: false,
        message:
          "Delete failed",
      });
    }
  }
);

module.exports =
  router;