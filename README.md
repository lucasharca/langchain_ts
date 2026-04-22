# LangChain Intro

A TypeScript project demonstrating the use of LangChain and LangGraph to build a conversational AI system with intent-based routing and text processing capabilities.

## Features

- **Chat Endpoint**: RESTful API endpoint for handling chat requests using Fastify.
- **Intent Identification**: Analyzes user messages to determine intent (uppercase, lowercase, or unknown).
- **Text Processing Nodes**: Transforms text based on identified intent:
  - Uppercase conversion
  - Lowercase conversion
  - Fallback response for unrecognized intents
- **LangSmith Integration**: Tracing and monitoring via LangSmith for debugging and analytics.

## Project Structure

- `src/`: Main source code
  - `index.ts`: Entry point
  - `server.ts`: Fastify server setup with chat endpoint
  - `graph/`: LangGraph implementation
    - `graph.ts`: Graph definition with nodes and edges
    - `factory.ts`: Graph factory
    - `nodes/`: Individual node implementations
- `tests/`: End-to-end tests
- `langgraph.json`: LangGraph configuration
- `package.json`: Dependencies and scripts
- `tsconfig.json`: TypeScript configuration

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables in `.env`:
   ```
   LANGSMITH_API_KEY=your_api_key
   LANGSMITH_TRACING_V2=true
   LANGCHAIN_PROJECT=langchain-intro
   ```

## Running the Project

- Start the LangGraph development server:
  ```bash
  npm run lang:serve
  ```

- For development with watch mode:
  ```bash
  npm run dev
  ```

## Testing

Run tests:
```bash
npm test
```

For development testing with watch mode:
```bash
npm run test-dev
```

## API Usage

Send a POST request to `/chat` with a JSON body containing a `question` field:

```json
{
  "question": "make this uppercase: hello world"
}
```

The response will be the processed output based on the identified intent.