import app from './app';
import config from './config';

const PORT = config.PORT;

const server = app.listen(PORT, () => {
  console.log(`>>> Server listening on port ${PORT}`);
  console.log(`>>> Health check: http://localhost:${PORT}/healthcheck`);
});

process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down gracefully');
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

export default server;