import express from 'express';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
    res.json({ message: 'Hello from a container!',
        service : 'hello-node',
        pod : process.env.pod || 'unknown',
        time : new Date().toISOString(),
     });
});

app.get('readyz', (req, res) => res.status(200).send('READY'));

app.get('healthz', (req, res) => res.status(200).send('HEALTHY'));


app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
