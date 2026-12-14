import express from "express";
import { connectDB } from "./config/db.js";
import { env } from "./config/env.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import multer from "multer";

const app = express();

app.use(express.json({ limit: "1mb"}));
app.use(express.urlencoded({extended: true}));


//ROUTES
app.get("/", (req,res)=>{
    res.status(200).json({
        success: true,
        message: "Blog API is running."
    })
})


app.use("/api/auth", authRoutes) //http://localhost:5000/api/auth/register
app.use("/api/user", userRoutes) //http://localhost:5000/api/user/me



// 404 HANDLER
app.use((req,res)=> {
    res.status(404).json({
        success: false,
        message: `Routes not found: ${req.method} ${req.originalUrl}`,
    });
});


//GLOBAL ERROR HANDLER
app.use((error, req, res, next)=> {
    console.error("Appleication Error:", error);

    //Multer specific errors
    if(error instanceof multer.MulterError){
        const messages = {
            LIMIT_FILE_SIZE: "uploaded file is too large",
            LIMIT_FILE_COUNT: "too mant files uploaded",
            LIMIT_UNEXPECTED_FILE: "unexpected file field or too many files",
        };

        return res.status(400).json({
            success: false,
            message: messages[error.code] || error.message,
        })
    }
    if(error.message === "Only JEPG, PNG, webp, JPG are allowed."){
        return res.status(400).json({
            success: false,
            message: error.message
        });
    };

    if(error instanceof SyntaxError && error.status === 400 && "body" in error) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON request body"
        });
    }
    return res.status(error.statusCode || 500).json ({
        success: false,
        message: error.statusCode && error.statusCode < 500
        ? error.message
        : "Internal server error"
    });
})


//START server

const startServer = async () => {
    try{
        await connectDB();

        app.listen(env.port, ()=> {
            console.log (
                `✅ Server running on http://localhost:${env.port}`
            )
        })
    } catch (error){
        console.error("❌ application startup failed:", error.message);
        process.exit(1);
    }
}
startServer();