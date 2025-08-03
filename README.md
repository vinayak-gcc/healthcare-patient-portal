# Healthcare Patient Portal

A full-stack web application that allows patients to upload, manage, and download their medical documents (PDFs). Built with React frontend and Express.js backend.

## Features

- 📁 Upload PDF documents with drag-and-drop support
- 📋 View all uploaded documents in a clean list
- ⬇️ Download documents with original filenames
- 🗑️ Delete documents with confirmation
- 📱 Responsive design for mobile and desktop

## Tech Stack

- **Frontend**: React.js, Axios, TailwindCSS
- **Backend**: Node.js, Express.js, Multer
- **Database**: SQLite3
- **File Storage**: Local filesystem

## Prerequisites

Before running this application, make sure you have:

- Node.js (v14 or higher)
- npm (v6 or higher)
- Git

Check your versions:

```bash
node --version
npm --version
```

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/healthcare-patient-portal.git
cd healthcare-patient-portal
```

### 2. Setup Backend

```bash
cd backend
npm install
npm run start
```

The backend server will start on `http://localhost:3001`

### 3. Setup Frontend (New Terminal)

```bash
cd frontend
npm install
npm run start
```

The frontend will start on `http://localhost:3000`

### 4. Open Your Browser

Navigate to `http://localhost:3000` and start uploading your PDF documents!

## Detailed Setup Instructions

### Backend Setup

1. **Navigate to backend directory**:

   ```bash
   cd backend
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Create environment file**:

   ```bash
   cp .env.example .env
   ```

4. **Start the server**:

   ```bash
   npm run start
   ```

   For development with auto-restart (using nodemon):

   ```bash
   npm run dev
   ```

### Frontend Setup

1. **Navigate to frontend directory**:

   ```bash
   cd frontend
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Create environment file**:

   ```bash
   cp .env.example .env
   ```

4. **Start the development server**:

   ```bash
   npm run start
   ```

## API Testing Examples

### Upload a Document

```bash
curl -X POST \
  http://localhost:3001/api/documents/upload \
  -H 'Content-Type: multipart/form-data' \
  -F 'file=@/path/to/your/document.pdf'
```

### List All Documents

```bash
curl -X GET http://localhost:3001/api/documents
```

### Download a Document

```bash
curl -X GET http://localhost:3001/api/documents/{id} --output downloaded-file.pdf
```

### Delete a Document

```bash
curl -X DELETE http://localhost:3001/api/documents/{id}
```

## Project Structure

```js
healthcare-patient-portal/
├── frontend/                 # React frontend application
│   ├── public/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── services/         # API communication
│   │   └── utils/           # Helper functions
│   └── package.json
├── backend/                  # Express.js backend API
│   ├── src/
│   │   ├── controllers/      # Route handlers
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Custom middleware
│   │   └── config/          # Configuration files
│   ├── uploads/             # File storage directory
│   ├── database/            # SQLite database
│   └── package.json
├── docs/                    # Documentation
├── design.md                # Technical design document
└── README.md               # This file
```

## Available Scripts

### Backend Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run setup-db` - Initialize database with tables

### Frontend Scripts

- `npm run start` - Start development server
- `npm run build` - Create production build
- `npm run eject` - Eject from Create React App

## Environment Variables

### Frontend (.env)

```js
REACT_APP_API_URL=http://localhost:3001
REACT_APP_MAX_FILE_SIZE=10485760
NODE_ENV=development
```

## File Upload Limitations

- **File Type**: Only PDF files are allowed
- **File Size**: Maximum 10MB per file
- **Concurrent Uploads**: One file at a time
- **Storage**: Files are stored locally in `backend/uploads/`

## Troubleshooting

### Common Issues

## **1. Port Already in Use**

```bash
# Kill process on port 3001
lsof -ti:3001 | xargs kill -9

# Or use different port
PORT=3002 npm start
```

## **2. Database Connection Error**

```bash
# Recreate database
cd backend
rm -f database/healthcare_portal.db
npm run setup-db
```

## **3. File Upload Fails**

- Check file size (max 10MB)
- Ensure file is PDF format
- Verify uploads directory exists and is writable

## **4. CORS Issues**

- Ensure frontend URL is allowed in backend CORS config
- Check that API_URL in frontend .env matches backend URL

## **5. Frontend Won't Start**

- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`

### Debug Mode

Enable debug logging in backend:

```bash
DEBUG=app:* npm run dev
```

### Database Reset

To reset the database and start fresh:

```bash
cd backend
rm -f database/healthcare_portal.db
npm run setup-db
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Search existing GitHub issues
3. Create a new issue with:
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment details (OS, Node version, etc.)
   - Screenshots if applicable
