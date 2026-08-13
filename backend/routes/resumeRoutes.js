const express = require("express");
const multer = require("multer");
const router = express.Router();

const resumeController = require("../contollers/resumeController");
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
});

router.post("/analyze", upload.single("resume"), resumeController.analyzeResume);
router.get("/analyses", resumeController.listAnalyses);

module.exports = router;
