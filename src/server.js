import express from 'express';
import { config } from 'dotenv';
import { connectDB, disconnectDB } from './config/db.js';
//Import routes 
import movieRoutes from './routes/movieRoutes.js'
import authRoutes from './routes/authRoutes.js'
//Body parsing middlewares


const app = express(); 
config();
connectDB(); 

app.use(express.json()); 

app.use("/movies",movieRoutes)
app.use("/auth",authRoutes)

const PORT = 5001;

app.listen(PORT, () =>{
    console.log(`Server is running on ${PORT}`)
})

//Handle unhandled promise rejections
process.on("unhandledRejection", (err)=>{
    console.error("Unhandled Rejection:", err);
    Server.close(async() =>{
        await disconnectDB(); 
        process.exit(1);
    });
});

//Handle uncaught exceptions 
process.on("uncaughtException", async(err) => {
    console.error("Uncaught Exception:",err);
    await disconnectDB(); 
    process.exit(1);
}) 

//graceful shutdown 
process.on("SIGTERM", async() => {
    console.log("SIGTERM received, shutting down gracefully");
    Server.close(async() =>{
        await disconnectDB(); 
        process.exit(0);
    })
})