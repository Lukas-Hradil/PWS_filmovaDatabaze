const express = require("express");
const multer = require("multer");
const path = require("path");

// Konfigurace Multeru pro nahrávání plakátů k filmům
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "public/uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

const router = express.Router();
const filmController = require("../controllers/filmController");
const requireLogin = require("../middlewares/authMiddleware");
const requireAdmin = require("../middlewares/adminMiddleware");

// Routy pro filmy
router.get("/", filmController.vsechnyFilmy);
router.get("/pridat", requireLogin, filmController.zobrazitFormularPridani);
router.post("/", requireLogin, upload.single("image"), filmController.pridatFilm);
router.get("/:id/upravit", requireAdmin, filmController.zobrazitFormularUpravy);
router.put("/:id", requireAdmin, upload.single("image"), filmController.upravitFilm);
router.delete("/:id", requireAdmin, filmController.smazatFilm);
router.get("/:id", filmController.detailFilmu);

module.exports = router;