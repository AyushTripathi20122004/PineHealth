require('dotenv').config()
const express = require('express')
const connectDb = require('../src/db/db')
const authRoute = require('../src/routes/auth.routes')
const bookingRoute = require('../src/routes/booking.route')
const adminRoute = require('../src/routes/admin.routes')
const userRoute = require('../src/routes/user.routes')
const createAdmin = require('./seed/createAdmin')
const cors = require('cors')
const cookieParser = require('cookie-parser')

createAdmin();
connectDb();
const app = express();

app.use(cors({
    origin:'https://pinehealth-1.onrender.com',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser())

// Authentication routes
app.use('/api/auth', authRoute);

// cottage booking Routes
app.use('/api', bookingRoute);

// admin routes to performe tasks like check booking , CRUD Oprations on cotages 
app.use('/api', adminRoute);

// User routes
app.use('/api', userRoute);

module.exports = app;
