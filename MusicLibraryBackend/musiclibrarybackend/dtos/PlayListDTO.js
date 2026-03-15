class PlaylistDTO {
  constructor(playlist) {
    this.id = playlist._id;
    this.playlistName = playlist.playlistName;
    this.userId = playlist.userId;
    this.songs = playlist.songs;
    this.createdAt = playlist.createdAt;
  }
}

module.exports = PlaylistDTO;