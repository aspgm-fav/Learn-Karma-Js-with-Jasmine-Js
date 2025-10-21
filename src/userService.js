class UserService {
  constructor() {
    this.users = [];
  }

  addUser(user) {
    if (!user.id || !user.name) throw new Error('Invalid user');
    this.users.push(user);
    return user;
  }

  getUsers() {
    return this.users;
  }

  getUserById(id) {
    return this.users.find(u => u.id === id) || null;
  }

  updateUser(id, newData) {
    const user = this.getUserById(id);
    if (!user) return null;
    Object.assign(user, newData);
    return user;
  }

  deleteUser(id) {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) return false;
    this.users.splice(index, 1);
    return true;
  }
}

if (typeof module !== 'undefined') module.exports = UserService;
