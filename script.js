const form = document.getElementById('userForm');
const usersList = document.getElementById('users');

window.addEventListener('DOMContentLoaded', loadUsers);

form.addEventListener('submit', addUser);

async function addUser(e) {

  e.preventDefault();

  const user = {
    username: document.getElementById('username').value,
    phone: document.getElementById('phone').value,
    email: document.getElementById('email').value
  };

  try {

    const res = await fetch(
      'http://localhost:3000/user/add-user',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
      }
    );

    const data = await res.json();

    showUser(data);

    form.reset();

  } catch (err) {
    console.log(err);
  }
}

async function loadUsers() {

  try {

    const res = await fetch(
      'http://localhost:3000/user/get-users'
    );

    const users = await res.json();

    users.forEach(user => {
      showUser(user);
    });

  } catch (err) {
    console.log(err);
  }
}

function showUser(user) {

  const li = document.createElement('li');

  li.innerHTML = `
      ${user.username}
      -
      ${user.email}
      -
      ${user.phone}
      <button onclick="deleteUser(${user.id})">
        Delete
      </button>
  `;

  usersList.appendChild(li);
}

async function deleteUser(id) {

  try {

    await fetch(
      `http://localhost:3000/user/delete-user/${id}`,
      {
        method: 'DELETE'
      }
    );

    location.reload();

  } catch (err) {
    console.log(err);
  }
}