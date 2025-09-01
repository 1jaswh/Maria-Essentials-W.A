# Maria Essentials - E-commerce Platform

A modern, full-stack e-commerce application built with React and Node.js, featuring a beautiful Material-UI design and comprehensive admin functionality.

## 🌟 Features

### Customer Features
- **Product Browsing**: Browse products by category with search and filtering
- **Shopping Cart**: Add/remove items with real-time cart updates
- **User Authentication**: Secure login/register with JWT tokens
- **Order Management**: View order history and track orders
- **Responsive Design**: Mobile-first design that works on all devices

### Admin Features
- **Dashboard**: Overview of sales, orders, and user statistics
- **Product Management**: Add, edit, and delete products with image uploads
- **Order Management**: Process and track customer orders
- **User Management**: Manage customer accounts and roles
- **Category Management**: Organize products by categories

## 🛠️ Technology Stack

### Frontend
- **React 19** - Modern React with hooks and functional components
- **Material-UI (MUI)** - Beautiful, accessible UI components
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Context API** - State management for auth and cart

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **JWT** - JSON Web Tokens for authentication
- **Multer** - File upload handling
- **Cloudinary** - Cloud image storage

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/1jaswh/Maria-Essentials-W.A.git
   cd maria-essentials
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Environment Setup**
   
   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/maria-essentials
   JWT_SECRET=your_jwt_secret_key_here
   NODE_ENV=development
   ```

5. **Start the application**
   
   In one terminal (server):
   ```bash
   cd server
   npm run dev
   ```
   
   In another terminal (client):
   ```bash
   cd client
   npm start
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📁 Project Structure

```
maria-essentials/
├── client/                 # React frontend
│   ├── public/            # Static files
│   ├── src/               # Source code
│   │   ├── components/    # Reusable components
│   │   ├── contexts/      # React contexts
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   └── utils/         # Utility functions
│   └── package.json
├── server/                 # Node.js backend
│   ├── middleware/         # Express middleware
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── uploads/           # File uploads
│   └── server.js          # Main server file
└── README.md
```

## 🔧 Available Scripts

### Server
- `npm start` - Start the production server
- `npm run dev` - Start the development server with nodemon

### Client
- `npm start` - Start the development server
- `npm run build` - Build for production
- `npm test` - Run tests

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (admin only)
- `PUT /api/products/:id` - Update product (admin only)
- `DELETE /api/products/:id` - Delete product (admin only)

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id` - Update order status (admin only)

## 🎨 Customization

The application uses a custom Material-UI theme with:
- **Primary Color**: Elegant purple (#8B5A96)
- **Secondary Color**: Soft pink (#F8BBD9)
- **Typography**: Poppins font family
- **Components**: Custom styling for buttons, cards, and forms

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Protected admin routes
- Input validation and sanitization
- CORS configuration

## 📱 Responsive Design

The application is built with a mobile-first approach and includes:
- Responsive navigation
- Mobile-optimized product cards
- Touch-friendly interface elements
- Adaptive layouts for all screen sizes

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Jaswh** - [GitHub Profile](https://github.com/1jaswh)

## 🙏 Acknowledgments

- Material-UI for the beautiful component library
- MongoDB for the database solution
- Express.js community for the robust framework
- React team for the amazing frontend library

---

**Maria Essentials** - Bringing elegance to e-commerce ✨
