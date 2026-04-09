# My E-commerce Backend

## Overview
This is a scalable e-commerce backend built with Node.js, Express, and MongoDB. It features JWT authentication, image storage with Cloudinary, and a structured architecture for easy expansion.

## Project Structure
```
my-ecommerce-backend
├── src
│   ├── config
│   ├── controllers
│   ├── middlewares
│   ├── models
│   ├── routes
│   ├── utils
│   ├── validators
│   ├── app.ts
│   └── server.ts
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

## Features
- **User Authentication**: Register and login with JWT-based authentication.
- **Product Management**: Full CRUD operations for products with advanced search and filtering.
- **Order Management**: Create and manage orders linked to sellers.
- **Image Upload**: Upload images to Cloudinary with resizing and compression.
- **Role-Based Access Control**: Different roles (admin, seller, user) with access restrictions.

## Getting Started

### Prerequisites
- Node.js
- MongoDB
- Cloudinary account

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd my-ecommerce-backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on the `.env.example` file and fill in your credentials.

### Running the Application
1. Start the server:
   ```
   npm run start
   ```

2. The server will run on `http://localhost:5000`.

## API Endpoints
- **Authentication**
  - `POST /api/auth/register`: Register a new user.
  - `POST /api/auth/login`: Login an existing user.

- **Products**
  - `GET /api/products`: Retrieve all products with optional search and filtering.
  - `GET /api/products/:slug`: Retrieve a product by slug.
  - `POST /api/products`: Create a new product (admin/seller only).
  - `PUT /api/products/:slug`: Update a product (admin/seller only).
  - `DELETE /api/products/:slug`: Delete a product (admin/seller only).

- **Orders**
  - `POST /api/orders`: Create a new order.
  - `GET /api/orders`: Retrieve all orders.
  - `PUT /api/orders/:id`: Update an order status.
  - `DELETE /api/orders/:id`: Delete an order.

## Validation
Request data is validated using Joi or Zod to ensure data integrity.

## Security
- Passwords are hashed using bcrypt.
- Routes are protected with JWT middleware.

## Contribution
Feel free to fork the repository and submit pull requests for improvements or features.

## License
This project is licensed under the MIT License.