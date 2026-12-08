// Vercel serverless function: serves every /api/* request (see vercel.json rewrites).
// The Express API is compiled to server/dist by `npm run build` before deployment.
export { default } from '../server/dist/vercel.js';
