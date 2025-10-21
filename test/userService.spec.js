const UserService = require('../src/userService');

describe('UserService CRUD', () => {
  let service;

  beforeEach(() => {
    service = new UserService();
  });

  it('should add a user', () => {
    const user = { id: 1, name: 'Asep' };
    service.addUser(user);
    expect(service.getUsers().length).toBe(1);
  });

  it('should get user by ID', () => {
    service.addUser({ id: 1, name: 'Asep' });
    const user = service.getUserById(1);
    expect(user.name).toBe('Asep');
  });

  it('should update a user', () => {
    service.addUser({ id: 1, name: 'Asep' });
    const updated = service.updateUser(1, { name: 'Budi' });
    expect(updated.name).toBe('Budi');
  });

  it('should delete a user', () => {
    service.addUser({ id: 1, name: 'Asep' });
    const deleted = service.deleteUser(1);
    expect(deleted).toBeTrue();
    expect(service.getUsers().length).toBe(0);
  });
});
