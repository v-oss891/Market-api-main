# Product Market API

A clean and simple CRUD REST API built with Node.js, Express, TypeScript, and Prisma ORM following Object-Oriented Programming (OOP) principles.

##  Features

- **Two Entities**: Products and Markets with proper relationships
- **Full CRUD Operations** for both entities
- **Clean OOP Architecture**: Controllers, Services, and Repositories
- **TypeScript** for type safety
- **Prisma ORM** for database management
- **Request Validation** using express-validator
- **Centralized Error Handling**
- **SQLite Database** (easily switchable to PostgreSQL)

## 📁 Project Structure

```
product-market-api/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── controllers/
│   │   ├── ProductController.ts
│   │   └── MarketController.ts
│   ├── services/
│   │   ├── ProductService.ts
│   │   └── MarketService.ts
│   ├── repositories/
│   │   ├── ProductRepository.ts
│   │   └── MarketRepository.ts
│   ├── routes/
│   │   ├── product.routes.ts
│   │   └── market.routes.ts
│   ├── middlewares/
│   │   ├── error.middleware.ts
│   │   └── validate.middleware.ts
│   ├── prisma/
│   │   └── client.ts
│   ├── app.ts
│   └── server.ts
├── .env
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## 🛠️ Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **Prisma ORM** - Database ORM
- **SQLite** - Database (default)
- **express-validator** - Request validation
- **dotenv** - Environment variables
- **cors** - CORS handling

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm 

## ⚙️ Installation & Setup

### 1. Clone or download the project

```bash
cd product-market-api
```

### 2. Install dependencies

```bash
npm install
```

The `.env` file should contain:

```env
DATABASE_URL="postgresql.db"
PORT=3000
NODE_ENV=development
```

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Run database migrations

```bash
npx prisma migrate dev --name
```

When prompted, enter a migration name (e.g., "init")

### 6. Start the development server

```bash
npm run dev
```

The API will be running at `http://localhost:3000`
# Market-api-main
