
const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.json({
    message: "DevOps Winter Arc - Day 51",
    project: "Advanced CI/CD Pipeline"
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "healthy"
  });
});

if (require.main === module) {
  const port = process.env.PORT || 3000;

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

module.exports = app;
