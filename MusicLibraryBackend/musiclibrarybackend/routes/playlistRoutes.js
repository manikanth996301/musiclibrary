const express = require("express");
const router = express.Router();

const playlistController = require("../controllers/playlistController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, playlistController.createPlaylist);
router.get("/", authMiddleware, playlistController.getUserPlaylists);
router.get("/:id", authMiddleware, playlistController.getPlaylistById);
router.put("/:id", authMiddleware, playlistController.updatePlaylist);
router.delete("/:id", authMiddleware, playlistController.deletePlaylist);

router.post("/:id/add-song", authMiddleware, playlistController.addSongToPlaylist);
router.post("/:id/remove-song", authMiddleware, playlistController.removeSongFromPlaylist);

module.exports = router;