let IS_PROD = true;

const server = IS_PROD
  ? "https://zoom-app-backend-rm6i.onrender.com"
  : "http://localhost:8000";

export default server;
