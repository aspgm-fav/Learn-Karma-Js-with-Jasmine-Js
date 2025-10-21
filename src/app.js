const service = new UserService();

function renderUsers() {
  const tbody = document.getElementById('userTableBody');
  tbody.innerHTML = '';

  service.getUsers().forEach(user => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${user.id}</td>
      <td>${user.name}</td>
      <td>
        <button onclick="editUser(${user.id})">Edit</button>
        <button onclick="deleteUser(${user.id})">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function addUser() {
  const id = Number(document.getElementById('userId').value);
  const name = document.getElementById('userName').value;

  if (!id || !name) return alert('Isi ID dan Nama!');
  service.addUser({ id, name });
  renderUsers();

  document.getElementById('userId').value = '';
  document.getElementById('userName').value = '';
}

function editUser(id) {
  const user = service.getUserById(id);
  if (!user) return;
  const newName = prompt('Edit nama:', user.name);
  if (newName) {
    service.updateUser(id, { name: newName });
    renderUsers();
  }
}

function deleteUser(id) {
  if (confirm('Hapus user ini?')) {
    service.deleteUser(id);
    renderUsers();
  }
}

window.onload = renderUsers;
