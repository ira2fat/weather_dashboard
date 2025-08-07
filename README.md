#  Weather Dashboard

A weather dashboard application built with **Angular 18** frontend and **Node.js** backend that allows users to track weather conditions for multiple cities.


## Prerequisites

Before running this application, make sure you have the following installed on your computer:

### Required Software:
- **Node.js** 
- **npm** 
- **MongoDB**
- **Angular CLI** 
```

## Installation & Setup



### 1. Backend Setup

#### Install backend dependencies:
```bash
npm install
```

#### Create environment file:
Create a `.env` file in the backend directory with the following content:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/widgets
```

#### Start MongoDB

#### Start the backend server:
```bash
npm run dev
```

You should see:
```
Server running on port 5000
Connected to MongoDB successfully
```

### 2. Frontend Setup

#### Install Angular CLI globally (if not installed):
```bash
npm install -g @angular/cli@17
```

#### Install frontend dependencies:
```bash
npm install
```

#### Start the Angular development server:
```bash
ng serve
```

### 3. Access the Application

Open your web browser and go to:
```
http://localhost:4200
```

The backend API will be running at:
```
http://localhost:5000
```

## Project Structure

```
weather_dashboard/
├── README.md
├── WORKFLOW_DIAGRAM.md          # System architecture & workflow diagrams
├── backend/
│   ├── package.json
│   ├── index.js                 # Main server file
│   ├── .env                     # Environment variables
│   ├── models/
│   │   └── Widget.js            # MongoDB widget model
│   ├── controllers/
│   │   └── widgetController.js  # API controllers
│   ├── routes/
│   │   └── widgets.js           # API routes
│   └── services/
│       └── weatherService.js    # Weather API service
└── frontend/
    ├── package.json
    ├── angular.json
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   │   └── widgets/     # Main component
    │   │   ├── services/
    │   │   │   └── widgets.service.ts
    │   │   ├── app.component.ts
    │   │   └── app.config.ts
    │   ├── styles.css
    └───── main.ts          
```

## API Endpoints

### Base URL: `http://localhost:5000`

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/widgets` | Get all weather widgets |
| POST | `/api/widgets` | Create a new weather widget |
| DELETE | `/api/widgets/:id` | Delete a specific widget |

### Example API Usage:
└──
**Create a widget:**
```bash
 POST http://localhost:5000/widgets \
  -H "Content-Type: application/json" \
  -d '{"location": "Berlin"}'
```

**Get all widgets:**
```bash
GET http://localhost:5000/widgets
```

##  Application Workflow

For detailed workflow diagrams and system architecture, see: **[WORKFLOW_DIAGRAM.md](./WORKFLOW_DIAGRAM.md)**

### Quick Overview:
1. **Frontend (Angular)** → User interactions and UI
2. **Backend (Node.js)** → API processing and business logic  
3. **Database (MongoDB)** → Data storage and retrieval
4. **External APIs** → Real-time weather information

## How to View the Diagrams

1. Install the **"Markdown Preview Mermaid Support"** extension in VS Code
2. Open `WORKFLOW_DIAGRAM.md`
3. Press `Ctrl + Shift + V` to see the diagram
