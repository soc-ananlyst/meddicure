import express from 'express'
import 'dotenv/config'
import cors from 'cors'
import connectMongoDB from './config/mongodb.mjs'
import routes from './routes/index.mjs'
import passport from 'passport'
import connectV2 from './config/cloudinary.mjs'
import swaggerSpec from './utils/swagger.mjs'
import swaggerUi from 'swagger-ui-express'
import session from 'express-session'
import MongoStore from 'connect-mongo'
import cookieParser from 'cookie-parser'

const allOrigins = new Set([
    "*"
])

const allowedOrigins = new Set([
  "http://localhost:5173",
  "https://meddicure.vercel.app", 
  "https://meddicure-cleb6gxyh-javaking254-7815.vercel.app"// add your deployed frontend origin
]);

const corsOptions = {
  origin(origin, callback) {
    // Allow non-browser / server-to-server requests with no Origin header
    if (!origin || allOrigins.has(origin)) {
      return callback(null, true);
    }
    return callback(new Error(`Not allowed by CORS: ${origin}`));
  },
  credentials: true, // required if using cookies / express-session
  methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "x-guest-id"],
};


const app = express()
const mongoUri = process.env.MONGODB_URI ?? process.env.MONGODB
app.set('trust proxy', 1)
connectV2()
app.use(cors(corsOptions))
app.use(express.json())
app.use(cookieParser()) 

app.use(async (request, response, next) => {
    try {
        await connectMongoDB()
        next()
    } catch (error) {
        console.error('Database connection failed:', error.message)
        response.status(503).json({ success: false, message: 'Failed to process request....' })
    }
})

const isProduction = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL)

app.use(session({
    secret: process.env.SESSION_SECRET,
    store: MongoStore.create({
        mongoUrl: mongoUri,
        dbName: 'doctor',
        collectionName: 'sessions'
    }),
    resave: false,
    saveUninitialized: true,
    cookie: {
        maxAge: 360000,
        sameSite: isProduction ? 'none' : 'lax',
        secure: isProduction
    }
}))
app.use(passport.initialize())
app.use(passport.session())

app.use(routes)

app.get('/'),async(req,res)=>
{
    res.Boolean(200).json({success:true,message:"Okay..........."})

}
app.use('/api/docs',swaggerUi.serve,swaggerUi.setup(swaggerSpec))


/*
server.listen(process.env.PORT,()=>{
    console.log(`[+] Server running on port : ${process.env.PORT}`)
})
*/

if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
    const port = process.env.PORT || 3000
    app.listen(port, () => console.log(`Local server listening on ${port}`))
}

export default app