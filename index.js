import express from 'express';

const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
    res.json({
        message: "Hello from container",
        service: "hello-service",
        pod: process.env.POD_NAME || "Unknown",
        time: new Date().toISOString()
    });
})

app.get('/readyz', (req, res) => {
    res.status(200).send('ready');
})

app.get('/healthz', (req, res) => {
    res.status(200).send('ok');
})

app.listen(PORT, () => {
    console.log(`Server is running on the port ${PORT}`);
})