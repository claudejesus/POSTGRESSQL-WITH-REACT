# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## HINT  --


cd D:\TEST\my-react-app
mkdir backend
cd backend
npm init -y
npm install express pg cors dotenv bcryptjs jsonwebtoken
npm install --save-dev nodemon
node server.js
Server running at http://localhost:5000
## result:
 **
  {
  "message": "Student Management API is running!",
  "database": "PostgreSQL"
}
 **

psql --version
Get-Service *postgres*



## FOR FRONTEND

cd D:\TEST\my-react-app


cd D:\TEST
npm create vite@latest . -- --template react
npm install
npm run dev
npm run dev

![how to run this app](image.png)