# Book Por API

Backend system for Book Borrowing using Express, MySQL, Prisma.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Initialize Database:
   ```bash
   npx prisma migrate dev --name init
   ```
   *Modify .env if needed (default: mysql://root:@localhost:3306/book_por)*

3. Run Server:
   ```bash
   npm run dev
   ```

## API Endpoints

### Authentication
- **Register**: `POST /api/auth/register`
  - Body: `{ "username": "user1", "password": "123", "full_name": "User One", "role": "user" }` (role: 'user' or 'admin')
- **Login**: `POST /api/auth/login`
  - Body: `{ "username": "user1", "password": "123" }`
  - Response: `{ "accessToken": "..." }`
- **Profile**: `GET /api/auth/profile` (Auth required)

### Books (Public/Admin)
- **List All**: `GET /api/books?status=available`
- **Get One**: `GET /api/books/:id`
- **Create (Admin)**: `POST /api/books`
  - Body: `{ "title": "Book 1", "author": "Author 1" }`
- **Update (Admin)**: `PUT /api/books/:id`
- **Delete (Admin)**: `DELETE /api/books/:id`

### Borrowing (User)
- **Borrow**: `POST /api/borrow/borrow`
  - Body: `{ "bookId": 1 }`
- **Return**: `POST /api/borrow/return`
  - Body: `{ "borrowId": 1 }`
- **History**: `GET /api/borrow/history`
- **Active Borrows (Admin)**: `GET /api/borrow/active`

### Admin
- **List Members**: `GET /api/admin/members`
- **Get Member**: `GET /api/admin/members/:id`

## Notes
- To access protected routes, add Header: `Authorization: Bearer <your_token>`
