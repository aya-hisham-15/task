const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });
const cors = require("cors");
const mongoose = require("mongoose");
const session = require("express-session");  
const { connectDB } = require('./config/connDB');
const authRouter = require('./router/authRouter')
const productRouter = require('./router/productRouter')
const userRouter = require('./router/userRouter')

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(cors());

app.use('/auth', authRouter)
app.use('/products', productRouter)
app.use('/users', userRouter)

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false,
        maxAge: 1000 * 60 * 5,
        httpOnly: true
    }
}));

app.set('view engine' , 'ejs');
app.set('views', path.join(__dirname, '/views'));
app.use(express.static(path.join(__dirname, '/public')));

connectDB();

mongoose.connection.once("connected", () => {
    console.log("Connected to MongoDB...........");
    server.listen(3000, () => {
        console.log("Server running on http://localhost:3000..........");
    });
});

mongoose.connection.on("error", (err) => {
    console.log(err);
});
