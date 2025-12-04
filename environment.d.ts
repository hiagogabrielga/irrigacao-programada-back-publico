declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: 'development' | 'production';
      PORT:number;
      URL:string,
      DB_HOST:string;
      DB_PORT:number;
      DB_USER:string;
      DB_PASSWORD:string;
      DB_DATABASE:string;
    }
  }
}

export {}