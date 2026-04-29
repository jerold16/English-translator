import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import bodyParser from 'body-parser'
import { pathLog } from './Utils/util.mjs'
import http from 'http'
import { Server } from 'socket.io'
import { initSocket } from './Sockets/socketHandlers.mjs'
import mongoose from 'mongoose'
import { indexRouter } from './Router/indexRouter.mjs'
import path from 'path'
import { fileURLToPath } from 'url'


const _filename = fileURLToPath(import.meta.url)
const _dirname = path.dirname(_filename)

const app = express()
dotenv.config()
let port = process.env.PORT || 9003


// Middlewares
const allowedOrigins = [
    'http://localhost:8921',
    'http://localhost:5173',
    'http://localhost:9991',

];

app.use(cors({
    origin: ['http://localhost:8921', 'http://localhost:9991',],
    credentials: true
}));
app.use(cookieParser())
app.use(express.static('static'))
app.use(bodyParser.json())
app.use(bodyParser.urlencoded())
app.use(bodyParser.urlencoded({ extended: true }))
app.use(pathLog)


// Socket io
const server = http.createServer(app)
export const io = new Server(server, {
    cors: {
        origin: ['http://localhost:9955', 'http://10.116.67.237:9955',
            'http://localhost:8921', 'http://10.116.67.237:9991'],
        methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE']
    }
})
// Initialization for the socket 
initSocket(io)

// Database
mongoose.connect(`mongodb://localhost:27017/${process.env.DATABASE}`).then(() => {
    console.log('Database connected with :', process.env.DATABASE);
}).catch((error) => {
    console.log(error, 'Database connection error', process.env.DATABASE);
})

app.use('/api', indexRouter)

app.get('/', (req, res) => {
    return res.sendFile(path.join(_dirname, 'html', 'index.html'))
})

server.listen(port, () => {
    console.log('Running server on the port :', port);

})
