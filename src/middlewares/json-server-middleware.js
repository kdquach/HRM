module.exports = (req, res, next) => {
  if (req.method === "POST" && req.path === "/auth/login") {
    const { username, password } = req.body;
    const users = require("../../db.json").users;
    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      res.json({
        user: userWithoutPassword,
        token: "fake-jwt-token",
      });
    } else {
      res.status(400).json({ message: "Invalid username or password" });
    }
    return;
  }

  if (req.path !== "/auth/login" && !req.path.startsWith("/users")) {
    if (req.headers.authorization !== "Bearer fake-jwt-token") {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }
  }

  next();
};
