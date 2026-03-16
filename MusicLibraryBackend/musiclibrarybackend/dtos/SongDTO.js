class SongDTO {
  constructor(song) {
    this._id = song._id;
    this.songName = song.songName;
    this.artist = song.artist?.artistName || song.artist;
    this.musicDirector = song.musicDirector;
    this.album = song.album?.albumName || song.album;
    this.releaseDate = song.releaseDate;
    this.songUrl = song.songUrl;
    this.isVisible = song.isVisible;
  }
}

module.exports = SongDTO;