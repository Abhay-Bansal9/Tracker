import express from 'express';
import http from 'http';
import path from 'path';
import { Server } from 'socket.io';
import { fileURLToPath } from 'url';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set("view engine", "ejs");

// static folder
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req,res)=>{
     res.render("index", {
        osmTile: process.env.OSM_TILE_URL
    });
});

io.on("connection", (socket)=>{
    socket.on("send-location", (data)=>{
        io.emit("recieve-location", {id:socket.id, ...data});
    })
    console.log("User connected");

    socket.on("disconnect", ()=>{
        io.emit("user disconnected", socket.io);
    })
});

server.listen(3000, ()=>{
    console.log("listening");
});