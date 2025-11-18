const users = JSON.parse(localStorage.getItem('umucyoUsers')) || [];

// Register
if (document.getElementById('register-form')) {
  document.getElementById('register-form').addEventListener('submit', e => {
    e.preventDefault();
    const name = e.target[0].value;
    const email = e.target[1].value.trim().toLowerCase();
    const password = e.target[2].value;
    const confirm = e.target[3].value;

    if (password !== confirm) return alert('Passwords do not match!');
    if (users.find(u => u.email === email)) return alert('Email already registered!');

    users.push({ name, email, password });
    localStorage.setItem('umucyoUsers', JSON.stringify(users));
    alert('Registration successful! You can now log in.');
    window.location.href = 'login.html';
  });
}

// Login
if (document.getElementById('login-form')) {
  document.getElementById('login-form').addEventListener('submit', e => {
    e.preventDefault();
    const email = e.target[0].value.trim().toLowerCase();
    const password = e.target[1].value;

    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem('umucyoCurrentUser', JSON.stringify(user));
      alert(`Welcome back, ${user.name.split(' ')[0]}!`);
      window.location.href = 'index.html';
    } else {
      alert('Invalid email or password');
    }
  });
}