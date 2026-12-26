# ShortURL — URL Shortener & Analytics

A modern, full-stack URL shortening and analytics platform built with the MERN stack. Create short links, manage URLs, and track visits through a unified, responsive dashboard.

## Overview

ShortURL transforms lengthy URLs into compact, shareable links while providing an intuitive dashboard for managing and monitoring link performance.

The project demonstrates practical full-stack development concepts, including RESTful API design, database modeling, asynchronous programming, React state management, client-side caching, and responsive interface development.

## Features

### URL Management

- Generate unique, shortened URLs.
- Automatically redirect visitors to original destinations.
- View and manage generated links.
- Copy shortened and original URLs with visual feedback.
- Display long URLs using responsive truncation.

### Analytics

- Track total generated links.
- Monitor total link visits.
- Identify the most visited link.
- View individual link statistics.
- Access timestamp-based visit history.

### User Interface

- Modern dark-themed dashboard.
- Dynamic link details panel.
- Interactive table row selection.
- Responsive column layouts.
- Independently scrollable content sections.
- Sticky table headers.

### Data Management

- Persistent MongoDB storage.
- Client-side caching using localStorage.
- Automatic background data refresh.
- Shared React state across components.
- Immediate dashboard updates following URL creation.

## Technology Stack

| Technology   | Purpose                                |
| ------------ | -------------------------------------- |
| React        | Frontend component architecture        |
| Tailwind CSS | Styling and responsive layouts         |
| Lucide React | Interface icons                        |
| Node.js      | Server-side JavaScript runtime         |
| Express.js   | REST API and request handling          |
| MongoDB      | Document-based database                |
| Mongoose     | Database modeling and operations       |
| Vite         | Frontend development and build tooling |

## System Architecture

```mermaid
flowchart TD
    A[React Dashboard] --> B[Shared Application State]
    B <--> C[LocalStorage Cache]
    B <--> D[Express REST API]
    D --> E[Controllers]
    E <--> F[(MongoDB)]

    B --> G[URL Form]
    B --> H[Statistics]
    B --> I[Links Table]
    I --> J[Link Details]

    K[Short URL Visitor] --> D
    D --> L[Original Destination]
```

The application separates presentation, business logic, and database operations to maintain a modular and extensible architecture.

## API Reference

Base URL:

```text
http://localhost:8000
```

| Method | Endpoint    | Description                  |
| ------ | ----------- | ---------------------------- |
| GET    | `/`         | Retrieve all URL records     |
| POST   | `/`         | Generate a shortened URL     |
| GET    | `/:shortId` | Redirect to the original URL |

### Create a shortened URL

```http
POST /
Content-Type: application/json
```

Request body:

```json
{
  "url": "https://example.com"
}
```

Example response:

```json
{
  "id": "zRAE1bUn"
}
```

Generated URL:

```text
http://localhost:8000/zRAE1bUn
```

### Retrieve all URLs

```http
GET /
```

Example response:

```json
[
  {
    "_id": "6b2a78a48913ad30eb7d4ad2",
    "redirectUrl": "https://example.com",
    "shortId": "zRAE1bUn",
    "visitedHistory": [
      {
        "timestamp": 1797946297356,
        "_id": "6b2a7bb9f75ee1e3013eb9a8"
      }
    ],
    "createdAt": "2026-12-22T13:18:28.352Z",
    "updatedAt": "2026-12-22T13:31:37.357Z"
  }
]
```

## Database Design

| Field            | Data type | Description                     |
| ---------------- | --------- | ------------------------------- |
| `_id`            | ObjectId  | Unique document identifier      |
| `shortId`        | String    | Shortened URL identifier        |
| `redirectUrl`    | String    | Original destination URL        |
| `visitedHistory` | Array     | Collection of visit records     |
| `timestamp`      | Number    | Visit time in Unix milliseconds |
| `createdAt`      | Date      | Document creation time          |
| `updatedAt`      | Date      | Last document modification      |

## Getting Started

### Prerequisites

Ensure the following are installed:

- Node.js
- npm
- MongoDB or a MongoDB Atlas account
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

Navigate to the project:

```bash
cd YOUR_REPOSITORY
```

### Backend Setup

```bash
cd backend
npm install
```

Configure the MongoDB connection using the backend's database configuration.

Start the backend using the development or start script defined in its `package.json`.

### Frontend Setup

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the application using the local URL provided by Vite.

## Frontend Architecture

```text
src/
├── components/
│   ├── pages/
│   │   └── Home.jsx
│   ├── Navbar.jsx
│   ├── Form.jsx
│   ├── Stats.jsx
│   ├── Links.jsx
│   └── LinkDetails.jsx
├── App.jsx
├── main.jsx
└── index.css
```

### Component Responsibilities

| Component   | Responsibility                                |
| ----------- | --------------------------------------------- |
| App         | Shared state, caching and API synchronization |
| Home        | Dashboard layout and link selection           |
| Navbar      | Application navigation                        |
| Form        | URL creation and clipboard operations         |
| Stats       | Aggregated link analytics                     |
| Links       | URL records and interactive selection         |
| LinkDetails | Individual URL information and visit history  |

## How It Works

1. The user submits an original URL.
2. The frontend sends a POST request to the Express server.
3. The backend generates a unique short identifier.
4. The URL record is stored in MongoDB.
5. The frontend retrieves the updated collection.
6. When a shortened URL is accessed, the backend records the visit and redirects the visitor.
7. The dashboard synchronizes its data and updates the analytics.

## Engineering Concepts

This project implements several fundamental software engineering concepts:

- Component-based architecture
- RESTful API development
- Separation of concerns
- Asynchronous JavaScript
- React Hooks
- Lifting state up
- Conditional rendering
- Derived state
- Database persistence
- Client-side caching
- Periodic data synchronization
- Immutable state operations
- Clipboard API integration

## Roadmap

- [x] URL shortening
- [x] URL redirection
- [x] MongoDB integration
- [ ] Visit tracking
- [ ] Analytics dashboard
- [x] Clipboard integration
- [x] Dynamic link details panel
- [x] Automatic data synchronization
- [ ] Advanced search and filtering
- [ ] Custom URL aliases
- [ ] Link editing and deletion
- [ ] User authentication
- [ ] QR code generation
- [ ] Link expiration
- [ ] Advanced analytics
- [ ] Real-time updates using WebSockets
- [ ] API rate limiting
- [ ] Production deployment
- [ ] Automated testing

## Contributing

Contributions, suggestions, and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push the branch.
5. Open a pull request.

## License

See the repository's license file for licensing information, if provided.

---

**ShortURL — Shorter links. Clearer insights.**

If you find this project useful, consider giving the repository a star.
