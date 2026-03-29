import morgan from 'morgan';

const morganFormat = ':method :url :status :res[content-length] - :response-time ms';

export const logger = morgan(morganFormat, {
  stream: {
    write: (message: string) => {
      const logLevel = message.includes('5') && message.includes('status') ? 'error' : 'info';
      console.log(`[${new Date().toISOString()}] ${logLevel.toUpperCase()}: ${message.trim()}`);
    },
  },
});

export const logError = (error: Error, context?: string): void => {
  console.error(
    `[${new Date().toISOString()}] ERROR${context ? ` [${context}]` : ''}: ${error.message}`,
    error.stack
  );
};

export const logInfo = (message: string, context?: string): void => {
  console.log(
    `[${new Date().toISOString()}] INFO${context ? ` [${context}]` : ''}: ${message}`
  );
};
