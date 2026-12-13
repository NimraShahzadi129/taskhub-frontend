# TaskHub Frontend

TaskHub is a simple task management application built with React and Vite.

## Features
- List all tasks.
- Add new tasks.
- Mark tasks as completed or incomplete.
- Delete tasks.
- Display the backend instance hostname.

## Technologies
- React
- JavaScript
- Vite
- CSS

## Run Locally

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file using `.env.example` as a template.
4. Configure the backend API URL in `.env`.
5. Start the development server:

```bash
npm run dev
```

## Environment Variables

| Variable | Description |
|---|---|
| VITE_API_BASE_URL | Backend API base URL |

Example:

```env
VITE_API_BASE_URL=http://localhost:3000
```

## Deployment

The frontend will be deployed using Azure Static Web Apps with GitHub Actions CI/CD.

Production and staging environments will be configured through deployment workflows.

## License

This project is created for academic purposes.# taskhub-frontend
React frontend for TaskHub task management application
