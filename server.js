const http = require('node:http');
const express = require("express");
const app = express();
const hostname = '127.0.0.1';
const port = 3000;
app.get("/test", (req, res) => {
    res.send("successfull");
});
app.listen(port, () => {
    console.log(`Server is running at http://${hostname}:${port}/`);
});