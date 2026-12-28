# 🌲 Pine & Hearth — Luxury Cottage Booking Website

**Pine & Hearth** is a modern cottage booking platform designed to provide a seamless experience for discovering and booking peaceful cottage stays in Mashobra, Himachal Pradesh.

The platform features an elegant frontend, user authentication, cottage management, booking functionality, and an admin dashboard to manage reservations and property listings.

## ✨ Features

- **Modern UI:** Elegant, responsive, and minimalistic design.
- **Cottage Discovery:** Browse available cottages and explore their details.
- **Image Galleries:** View cottage images and property highlights.
- **User Authentication:** User registration, login, and logout.
- **Booking System:** Book cottages and manage reservations.
- **User Dashboard:** View personal booking information.
- **Admin Dashboard:** Manage cottages and booking orders.
- **Booking Management:** Update booking statuses and handle cancellations.
- **Image & Video Uploads:** Upload and manage cottage media using ImageKit.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.

## 🛠️ Tech Stack

### Frontend
- **React.js** – Building interactive user interfaces.
- **Tailwind CSS** – Utility-first styling.
- **CSS** – Custom styling and animations.
- **Axios** – HTTP requests and API integration.
- **Swiper.js** – Responsive sliders and carousels.
- **GSAP** – Advanced animations and interactive effects.

### Backend
- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend framework and REST API development.
- **MongoDB** – NoSQL database.
- **MongoDB Atlas** – Cloud database hosting.
- **ImageKit** – Image and video storage and optimization.

### Deployment & Tools
- **Render** – Frontend and backend deployment.
- **v0 by Vercel** – AI-assisted UI design and development.

## 🏗️ Project Architecture

The project is organized into separate frontend and backend applications.

```text
Pine & Hearth/
│
├── clientSide/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── assets/
│   │   └── App.jsx
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── db/
│   │   └── seed/
│   └── package.json
│
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/AyushTripathi20122004/PineHealth.git
```

### 2. Setup Frontend

```bash
cd PineHealth/clientSide
npm install
```

Create a `.env` file inside the `clientSide` directory:

```env
VITE_SERVER_URL=http://localhost:3000
```

Start the frontend:

```bash
npm run dev
```

### 3. Setup Backend

Open another terminal:

```bash
cd PineHealth/backend
npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
ADMIN_MOBILE_NUMBER=your_admin_mobile_number

IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint

FRONTEND_URL=http://localhost:5173
```

Start the backend:

```bash
npm start
```

**Note:** Never commit your `.env` files or expose your private credentials.

## 🌐 Live Demo

**Website:** https://pinehealth-1.onrender.com

**Backend API:** https://pinehealth-2.onrender.com

## 🚀 Deployment

The frontend and backend are deployed separately using **Render**.

- Frontend: React.js application deployed on Render.
- Backend: Node.js and Express.js API deployed on Render.
- Database: MongoDB Atlas.
- Media storage: ImageKit.

## 🤖 AI-Assisted Development

**v0 by Vercel** was used as an AI-assisted development tool to explore UI concepts, generate design ideas, and speed up frontend development.

## 👨‍💻 Developer

**Aayush Tripathi**

- GitHub: [@AyushTripathi20122004](https://github.com/AyushTripathi20122004)

---

⭐ If you like this project, consider giving the repository a star!

**Pine & Hearth — A Little World of Your Own.**
