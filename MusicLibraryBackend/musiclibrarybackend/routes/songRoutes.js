const express = require("express");
const router = express.Router();
const upload = require("../utils/upload");
const songController = require("../controllers/songController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get("/", authMiddleware, songController.getAllSongs);
router.get("/search", authMiddleware, songController.searchSongs);
router.get("/:id", authMiddleware, songController.getSongById);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("create_song"),
  upload.single("song"),
  songController.createSong
);

router.put(
  "/:id",
  authMiddleware,
  roleMiddleware("edit_song"),
  songController.updateSong
);

router.delete(
  "/:id",
  authMiddleware,
  roleMiddleware("delete_song"),
  songController.deleteSong
);

router.patch(
  "/:id/visibility",
  authMiddleware,
  roleMiddleware("edit_song"),
  songController.toggleVisibility
);

module.exports = router;