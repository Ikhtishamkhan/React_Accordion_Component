process.on('uncaughtException', (err) => {
  console.log('UNCAUGHT EXCEPTION:', err);
});
process.on('unhandledRejection', (err) => {
  console.log('UNHANDLED REJECTION:', err);
});
import { createServer } from 'vite';

async function run() {
  try {
    const server = await createServer({
      configFile: false,
      root: process.cwd(),
    });
    await server.listen();
    console.log('Vite server started');
    server.close();
  } catch (e) {
    console.error('Error starting Vite:', e);
  }
}
run();
