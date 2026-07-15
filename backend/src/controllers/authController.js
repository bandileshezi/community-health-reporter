const users = [];

// =====================
// REGISTER
// =====================
exports.register = (req, res) => {
  const { name, email, password } = req.body;

  const exists = users.find((u) => u.email === email);

  if (exists) {
    return res.json({
      message: "Email already exists",
    });
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    password,
    role: "citizen",
  };

  users.push(newUser);

  res.json({
    message: "Registration successful",
  });
};

// =====================
// LOGIN
// =====================
exports.login = (req, res) => {
  const { email, password } = req.body;

  // =====================
  // ADMIN LOGIN
  // =====================
  if (
    email === "admin@health.gov" &&
    password === "admin123"
  ) {
    return res.json({
      token: "admin-token",
      id: 0,
      name: "System Administrator",
      email: "admin@health.gov",
      role: "admin",
      message: "Administrator Login Successful",
    });
  }

  // =====================
  // CITIZEN LOGIN
  // =====================
  const user = users.find(
    (u) =>
      u.email === email &&
      u.password === password
  );

  if (!user) {
    return res.json({
      message: "Invalid email or password",
    });
  }

  res.json({
    token: "citizen-token",
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    message: "Login Successful",
  });
};