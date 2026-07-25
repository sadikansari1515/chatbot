# Chatbot Project

This project is a simple AI-powered chat application with a React frontend and a Node.js backend. The frontend sends user messages to the backend over Socket.IO, and the backend uses the Google GenAI service to generate responses.

## Features

- Real-time chat interface built with React
- Socket.IO-based communication between frontend and backend
- AI response generation from the backend service
- Vite-based frontend development workflow

## Project Structure

- backend/ - Express + Socket.IO server and AI service
- frontend/ - React + Vite client app

## Prerequisites

Make sure you have the following installed:

- Node.js (recommended: v18 or newer)
- npm

## Installation

1. Open the project folder:
   ```bash
   cd chatbot
   ```

2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

3. Install frontend dependencies:
   ```bash
   cd ../frontend
   npm install
   ```

## Environment Setup

Create a `.env` file inside the backend folder if your Google AI setup requires it.

Example:

```env
GOOGLE_GENAI_API_KEY=your_api_key_here
```

If your environment uses a different variable name for the Google GenAI SDK, update it accordingly.

## Running the Project

### Start the backend

Open a terminal and run:

```bash
cd backend
node server.js
```

The backend server will start on:

- http://localhost:3000

### Start the frontend

Open a second terminal and run:

```bash
cd frontend
npm run dev
```

The frontend will usually open at:

- http://localhost:5173

## Usage

1. Open the frontend URL in your browser.
2. Type a message in the chat box.
3. The message is sent to the backend and the AI response appears in the chat.

## Notes

- The backend currently expects the frontend to connect to `http://localhost:3000`.
- If you run into AI-related errors, verify that your API credentials are configured correctly in the backend environment.
