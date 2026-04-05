import express from 'express';
import env from './config/env.js';
import healthRoutes from './routes/health.routes.js';

const app = express();

app.use(express.json());

app.use(healthRoutes);

app.listen(env.port, () => {
  console.log(`[DUMA] Server running on http://localhost:${env.port}`);
  console.log(`[DUMA] Environment: ${env.nodeEnv}`);
});