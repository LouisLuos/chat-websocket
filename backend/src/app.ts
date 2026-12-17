import express, { type Request, type Response } from 'express';

const app = express();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello Worldsdaada!');
});

app.listen(3000, () => {
    console.log("Está rodnado na porta 3000")
});