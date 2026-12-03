const http = require('http');
const app = require('./app');

const SERVER_PORT = process.env.SERVER_PORT || 5000;

const httpServer = http.createServer(app);

httpServer.listen(SERVER_PORT, () => {
    console.log(`Server is listening http://localhost:${SERVER_PORT}`);
});