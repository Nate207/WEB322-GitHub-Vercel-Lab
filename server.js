const express = require("express");

const app = express();

const HTTP_PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send(`William Clark = WEB322 ${new Date().toISOString()}`);

}); 

app.listen(HTTP_PORT, ()=> {
    console.log(`Server listening on port ${HTTP_PORT}`);

});