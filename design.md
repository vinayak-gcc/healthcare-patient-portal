# Healthcare Patient Portal

A full-stack web application that allows patients to upload, manage, and download their medical documents (PDFs). Built with React frontend and Express.js backend.

## 📦 Tech Stack

### Frontend

- **React** with **Tailwind CSS**
- Component-based architecture for modular, maintainable UI with Tailwind
- Utility-first styling with responsive design

### Backend  

- **Express.js** (Node.js)
- Lightweight REST API with middleware support
- Handles file uploads and routing with minimal configuration

### Database

- **SQLite**
- File-based database perfect for local applications
- No server setup required, ideal for prototyping

## 🏗 Architecture Overview

### System Flow

```js
[ React Frontend ]
        │
        ▼
[ Express Backend (API) ]
        │
    ┌───┴────┐
    ▼        ▼
[uploads/]  [SQLite DB]
(files)     (metadata)
```

### Data Flow

1. User uploads file via React form
2. Request sent to Express `/api/documents/upload`
3. File saved to `uploads/`, metadata saved to SQLite
4. Documents fetched from `/api/documents` endpoint
5. Downloads triggered via `/api/documents/:id`
6. Deletions handled via `/api/documents/:id` (DELETE)

## 📡 API Specification

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/documents/upload` | POST | Upload a PDF document |
| `/api/documents` | GET | List all uploaded files |
| `/api/documents/:id` | GET | Download a specific file |
| `/api/documents/:id` | DELETE | Delete a file |

### Example Usage

#### 📤 Upload Document

```bash
curl -X POST http://localhost:3001/api/documents/upload \
  -H "Content-Type: multipart/form-data" \
  -F "file=@/path/to/document.pdf"
```

**Response:**

```json
{
  "message": "File uploaded successfully",
  "document": {
    "id": 1,
    "filename": "report.pdf",
    "filesize": 204800,
    "uploaded_at": "2025-08-01T10:22:00.000Z"
  }
}
```

#### 📚 List All Documents

```bash
curl -X GET http://localhost:3001/api/documents
```

**Response:**

```json
[
  {
    "id": 1,
    "filename": "report.pdf",
    "filesize": 204800,
    "uploaded_at": "2025-08-01T10:22:00.000Z"
  }
]
```

#### 📥 Download Document

```bash
curl -X GET http://localhost:3001/api/documents/{id} --output downloaded.pdf
```

#### ❌ Delete Document

```bash
curl -X DELETE http://localhost:3001/api/documents/{id}
```

**Response:**

```json
{
  "message": "Document deleted successfully"
}
```

## 🔁 Data Flow Details

### File Upload Process

1. User selects PDF and submits form
2. Frontend sends POST request to `/api/documents/upload`
3. Backend validates PDF format and saves to `uploads/` directory
4. Metadata (filename, size, date) stored in SQLite
5. Success response returned to frontend
6. File list automatically updates

### File Download Process

1. User clicks "Download" button
2. Frontend calls GET `/api/documents/:id`
3. Backend fetches file path from database
4. File streamed to browser for download

## 🧠 System Assumptions

- **Single-user system** - No authentication or user ownership
- **PDF files only** - Validated by MIME type and file headers
- **Maximum file size ~10MB** - Enforced via multer middleware
- **Local file storage** - Files stored in `uploads/` directory
- **Unique filenames** - Automatic renaming prevents collisions
- **Low concurrency** - SQLite suitable for single-user scenarios

## 🚀 Scaling Considerations

For supporting **1,000+ users**, i would consider these upgrades:

### Database & Storage

- Migrate from **SQLite to PostgreSQL** for concurrent access
- Move file storage to **cloud services** (AWS S3, Google Cloud Storage)
- Implement **user-to-document relationships**

### Security & Performance that can be added

- Add **user authentication** (JWT or session-based)
- Implement **rate limiting** and request validation
- Use **Nginx or CDN** for static file delivery
- Added security headers (helmet.js, CORS configuration)

### Infrastructure

- Containerize with **Docker** for consistent deployments
- Add **load balancing** for high availability
- Implement **database connection pooling**
- Set up **monitoring and logging** systems

## 🛠 Getting Started

1. Clone the repository
2. Install dependencies: `npm install`
3. Start backend after cd backend: `npm run start`
4. Start frontend after cd frontend: `npm run start`
5. Access application at `http://localhost:3000`
