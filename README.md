# Free Downloader

A colorful GenZ/AI-themed media downloader website with a demo backend.

## Run locally

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

Open `http://localhost:8080` in your browser.

## API

POST `/api/download`

Request body:

```json
{
  "url": "https://www.youtube.com/watch?v=example",
  "platform": "youtube"
}
```

Response:

```json
{
  "success": true,
  "message": "Demo: youtube download request received.",
  "url": "...",
  "platform": "youtube",
  "downloadLink": "..."
}
```

## Docker

Build and run:

```bash
docker build -t free-downloader .
docker run -p 8080:8080 free-downloader
```
