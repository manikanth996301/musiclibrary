class UserDTO {
  constructor(user) {
    this.id = user._id;
    this.name = user.name;
    this.email = user.email;
    this.phone = user.phone;
    this.role = user.role;
        this.isVerified = user.isVerified;
    this.createdAt = user.createdAt;
  }
}

module.exports = UserDTO;