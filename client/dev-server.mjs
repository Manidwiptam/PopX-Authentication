import { createServer } from 'vite';
import react from '@vitejs/plugin-react';

const server = await createServer({
  root: '.',
  plugins: [react()],
  server: {
    host: 'localhost',
    port: 5173,
    strictPort: false
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom']
  }
});

await server.listen();
server.printUrls();

