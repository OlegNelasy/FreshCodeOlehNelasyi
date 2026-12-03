const http = require('http');
const express = require('express');

const SERVER_PORT = process.env.SERVER_PORT || 5000;
const app = express();

app.get('/', (req, res) => {
    res.status(200).send('app result');
})

const httpServer = http.createServer(app);

httpServer.listen(SERVER_PORT, () => {
    console.log(`Server is listening http://localhost:${SERVER_PORT}`);
});