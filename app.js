import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDb } from './src/models/db.js';
import authRoutes from './src/routes/authRoutes.js';
import propertyRoutes from './src/routes/propertyRoutes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Initialize Database
initDb().then(() => {
  console.log('Database initialized');
}).catch(err => {
  console.error('Database initialization failed', err);
});

app.get('/', (req, res) => {
  res.send('NaijaPropConnect API is running');
});

app.use('/api/auth', authRoutes);
app.use('/api/properties', propertyRoutes);

const PORT = process.env.PORT || 3000;
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;
