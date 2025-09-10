# Invoice Management System

## Technology Stack

### Frontend
- Angular 17
- Angular Material
- TypeScript
- SCSS

### Backend
- NestJS
- TypeORM
- MySQL
- TypeScript

### Database
- MySQL 8.0+

## Project Structure

```
invoice-management/
├── backend/                 # NestJS Backend
│   ├── src/
│   │   ├── invoice/        # Invoice module
│   │   │   ├── entities/   # Database entities
│   │   │   ├── dto/        # Data transfer objects
│   │   │   ├── invoice.controller.ts
│   │   │   ├── invoice.service.ts
│   │   │   └── invoice.module.ts
│   │   ├── config/         # Configuration files
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   └── tsconfig.json



├── frontend/               # Angular Frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── pages/      # Page components
│   │   │   ├── services/   # Angular services
│   │   │   ├── models/     # TypeScript models
│   │   │   ├── app.component.ts
│   │   │   └── app.routes.ts
│   │   ├── styles.scss
│   │   └── main.ts
│   ├── package.json
│   └── angular.json
├── database/               # Database files
│   └── schema.sql
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### 1. Database Setup

```bash
# Start MySQL service
# Create database and run schema
mysql -u root -p < database/schema.sql
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Set up environment variables
# Create .env file with:
DB_HOST=localhost
DB_PORT=4200
DB_USERNAME=root
DB_PASSWORD=your_password
DB_DATABASE=invoice_management
NODE_ENV=development
PORT=3000

# Start the backend server
npm run start:dev
```

The backend will be available at `http://localhost:3000`

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The frontend will be available at `http://localhost:4200`
