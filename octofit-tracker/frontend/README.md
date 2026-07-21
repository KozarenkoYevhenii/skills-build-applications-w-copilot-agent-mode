# Octofit Frontend

## Environment setup

Define VITE_CODESPACE_NAME in a local env file when running in Codespaces.

Example .env.local:

VITE_CODESPACE_NAME=your-codespace-name

The app builds API URLs as:

https://${import.meta.env.VITE_CODESPACE_NAME}-8000.app.github.dev/api/[resource]/

If VITE_CODESPACE_NAME is not set, the app safely falls back to:

http://localhost:8000/api/[resource]/

## Run

npm install
npm run dev
