import express from 'express';
import { json } from 'body-parser';
import mainRouter from './routes';

const app = express();

app.use(json());
app.use('/api', mainRouter);

// Error handling middleware
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

export default app;