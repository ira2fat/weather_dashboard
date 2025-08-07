# Weather Dashboard - Application Workflow

## Frontend → Backend → Database Flow

```mermaid
sequenceDiagram
    participant U as  User
    participant A as  Frontend
    participant B as  Node.js Backend
    participant D as  MongoDB
    participant W as  Weather API

    Note over U,W: Creating a New Weather Widget
    U->>A: Enter city name & click "Add City"
    A->>B: POST /widgets {"location": "Berlin"}
    B->>W: Fetch weather data for Berlin
    W-->>B: Return weather data
    B->>D: Save widget with weather data
    D-->>B: Confirm saved
    B-->>A: Return new widget data
    A-->>U: Display new weather widget

    Note over U,W: Loading Dashboard
    U->>A: Open weather dashboard
    A->>B: GET /widgets
    B->>D: Query all widgets
    D-->>B: Return widgets array
    B-->>A: Send widgets with weather data
    A-->>U: Render all weather widgets

    Note over U,W: Deleting a Widget
    U->>A: Click delete on widget
    A->>B: DELETE /widgets/:id
    B->>D: Remove widget from database
    D-->>B: Confirm deletion
    B-->>A: Success response
    A-->>U: Remove widget from UI
```
## Data Flow

1. **Frontend (Angular)** handles user interactions and displays weather widgets
2. **Backend (Node.js)** processes API requests and manages business logic
3. **Database (MongoDB)** stores widgets
4. **External APIs** provide real-time weather information

## Important Components

### Frontend Components
- **Widget Service** (`widgets.service.ts`) - Handles HTTP requests to backend
- **Widgets Component** (`widgets.component.ts`) - Main UI component
- **HttpClient** - Angular's HTTP client for API communication

### Backend Components  
- **Widget Controller** (`widgetController.js`) - Processes API requests
- **Weather Service** (`weatherService.js`) - Integrates with external weather APIs
- **Widget Model** (`Widget.js`) - Defines database schema
- **Routes** (`widgets.js`) - API endpoint definitions
