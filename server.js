const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

const buildPath = path.join(__dirname, "build");
app.use(express.static(buildPath));

// Fallback for React Router
app.use((_req, res) => {
    res.sendFile(path.join(buildPath, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
