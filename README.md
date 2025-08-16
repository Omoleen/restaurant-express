# Restaurant Management API

A comprehensive Node.js/Express.js API for managing restaurant operations, including menu items and staff management. This system provides both a RESTful API and an admin interface for efficient restaurant data management.

## Live Demo

🚀 **[View Live Demo](https://restaurant-express-eight.vercel.app/)**

The application is deployed on Vercel and provides a full-featured admin interface for managing restaurant menu items and staff. You can explore the following features:
- Browse and manage menu items across different categories
- View and update staff information
- Real-time updates to the menu and staff database

## Tech Stack

- **Backend**: Node.js (>= 18.0.0), Express.js
- **Database**: MongoDB with Mongoose ODM
- **Template Engine**: Pug
- **Other Tools**: CORS for cross-origin support, dotenv for environment management

## Features

### Food Items Management
- Complete menu management system
- Categories include:
  - Appetizers
  - Salads
  - Main Courses
  - Desserts
  - Beverages
- Track item availability
- Manage prices and descriptions

### Staff Management
- Comprehensive staff records management
- Support for various roles:
  - Management Team (General Manager, Assistant Manager)
  - Kitchen Staff (Executive Chef, Sous Chef, Line Cook)
  - Service Staff (Servers, Bartenders, Hosts)
  - Support Staff

### Admin Interface
- User-friendly web interface for data management
- Real-time updates
- Responsive design for various devices

## API Endpoints

### Food Items

#### Admin Routes
- GET `/admin/food-items` - List all food items
- POST `/admin/food-items` - Create a new food item
  ```json
  {
    "name": "Item Name",
    "price": 19.99,
    "description": "Item description",
    "category": "Main Course",
    "isAvailable": true
  }
  ```
- PUT `/admin/food-items/:id` - Update a food item
- DELETE `/admin/food-items/:id` - Delete a food item

### Staff

#### Admin Routes
- GET `/admin/staff` - List all staff members
- POST `/admin/staff` - Add a new staff member
  ```json
  {
    "name": "John Doe",
    "email": "john@restaurant.com",
    "phone": "555-0123",
    "position": "Server"
  }
  ```
- PUT `/admin/staff/:id` - Update staff information
- DELETE `/admin/staff/:id` - Remove a staff member

## Setup and Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd restaurant-express
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory with the following variables:
   ```env
   PORT=3000
   MONGO_URI=mongodb://your-mongodb-uri/
   DB_NAME=restaurant
   NODE_ENV=development
   ```

4. **Database Initialization**
   The system comes with seed data for initial setup. The database will be automatically initialized with sample menu items and staff records.

5. **Development Mode**
   ```bash
   npm run dev
   ```

6. **Production Mode**
   ```bash
   npm start
   ```

## Development Guidelines

### Code Structure
- `modules/` - Core application modules
  - `models/` - Database schemas and models
  - `routes/` - API route handlers
  - `functions/` - Business logic
- `views/` - Pug templates for admin interface
- `public/` - Static assets

### Best Practices
- Follow RESTful API conventions
- Use async/await for asynchronous operations
- Maintain proper error handling
- Keep code modular and reusable

## Deployment

This API is configured for deployment to various platforms:

1. **Environment Setup**
   - Set all required environment variables
   - Configure MongoDB connection string
   - Set NODE_ENV to 'production'

2. **Platform-Specific Configuration**
   - Vercel: Use vercel.json configuration
   - Heroku: Use Procfile
   - Other platforms: Follow platform-specific guidelines

3. **Security Considerations**
   - Enable CORS for your frontend domain
   - Use secure MongoDB connection string
   - Implement rate limiting in production

## License

ISC License

## Author

[Your Name/Organization] 