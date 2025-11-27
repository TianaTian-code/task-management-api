// src/index.ts
import 'reflect-metadata';
import { AppDataSource } from './config/data-source';
import { createApp } from './app';

const PORT = 4000;

AppDataSource.initialize()
  .then(() => {
    console.log('✅ Data Source initialized');
    const app = createApp();
    app.listen(PORT, () => {
      console.log(`🚀 Server listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ Error during Data Source initialization', err);
  });
