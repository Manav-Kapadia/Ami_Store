# Ami Store - Project Documentation

## 🌟 Overview
**Ami Store** is a premium, localized MERN stack marketplace application designed specifically for campus and community-based trading. The platform empowers users to buy, sell, and exchange items in a secure, real-time environment with a heavy focus on modern aesthetics and intuitive user experience.

---

## 📝 Description
The website serves as a peer-to-peer marketplace where students and staff can list products ranging from electronics and books to furniture and sports gear. It bridges the gap between traditional e-commerce and local classifieds by providing a robust infrastructure for real-time communication, secure checkouts, and advanced product discovery.

---

## 🎯 Motive
The primary motive behind Ami Store is to solve the challenges of **campus commerce**:
1.  **Security**: Reducing the risks associated with meeting strangers from general marketplaces.
2.  **Convenience**: Eliminating shipping costs and delays by facilitating on-campus handovers.
3.  **Sustainability**: Promoting a circular economy within the campus by making it easy to resell used items.
4.  **Community**: strengthening campus bonds through a shared trading platform.

---

## 🏗️ Structure
The project follows a clean **Client-Server architecture** with a clear separation of concerns:

### 📁 Project Hierarchy
```bash
Ami Store/
├── client/                 # Frontend (Vite + React)
│   ├── public/             # Static assets
│   ├── src/
│   │   ├── components/     # Reusable UI components (Navbar, Modal, etc.)
│   │   ├── pages/          # Route-level views (Home, Profile, etc.)
│   │   ├── redux/          # State management (slices and store)
│   │   ├── utils/          # API configurations and constant helpers
│   │   └── App.jsx         # Routing and core logic
│   └── index.html          # Entry point
├── server/                 # Backend (Node + Express)
│   ├── config/             # DB and Environment configurations
│   ├── controllers/        # Business logic for requests
│   ├── middleware/         # Auth, error handling, and file upload logic
│   ├── models/             # Mongoose/MongoDB schemas
│   ├── routes/             # RESTful API endpoints
│   ├── uploads/            # Local storage for product images
│   └── server.js           # Server entry point & Socket integration
```

---

## 💻 Implementation (Tech Stack)
Ami Store is built using the **MERN** stack, augmented with modern libraries for a premium experience.

### 🎨 Frontend
- **React 19**: Modern UI component library.
- **Vite**: High-performance development and build tool.
- **Redux Toolkit**: Centralized state management for authentication, cart, and products.
- **React Router Dom**: sophisticated SPA routing.
- **Lucide React**: Premium icon set.
- **Vanilla CSS**: Custom-crafted **Glassmorphism** design system with dynamic animations.

### ⚙️ Backend
- **Node.js & Express**: High-performance runtime and framework for the API.
- **Socket.io**: Enabling real-time, low-latency messaging.
- **JWT & Bcrypt**: Secure authentication and industry-standard password hashing.
- **Multer**: Handling multi-image uploads for product listings.

### 🗄️ Database
- **MongoDB**: NoSQL database for flexible data modeling.
- **Mongoose**: ODM for robust data validation and schema management.

### 🛠️ Third-Party Integrations
- **Razorpay**: Integrated for secure payment processing and order management.
- **Twilio**: SMS gateway for instant notifications.
- **Nodemailer**: Automated email confirmations and communication.

---

## 🚀 Key Features
1.  **Real-Time Messaging**: Instant buyer-seller chat powered by Socket.io.
2.  **Advanced Filtering**: Multi-criteria search (Price Range, Condition, Categories) and Sorting (Price, Newest).
3.  **Premium Sell Flow**: A multi-image upload interface with product condition tracking.
4.  **Seller Dashboard**: "My Products" section for managing listings and tracking inventory status.
5.  **Shopping Cart**: Intuitive checkout flow with integrated payment gateway.
6.  **Modern Aesthetics**: Full-site **Glassmorphism** theme, dark-mode compatible, and mobile-responsive.

---

## 🏁 Goal
The ultimate goal of Ami Store is to become the **de facto commerce operating system** for any campus community. We aim to provide a platform that is so intuitive and aesthetically pleasing that it feels like a native extension of the campus experience, making trading as easy as sending a message.
