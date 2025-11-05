import {WebSocketServer} from "ws";
import { client } from "@repo/db/client";   

const server = new WebSocketServer({ port: 3000 });

server.on("connection", async (socket) => {
    console.log("Client connected");

    try {
        await client.user.create({
            data: {
                email: Math.random().toString(36),
                password: Math.random().toString(36),
            },
        });
        socket.send(JSON.stringify({
            message: "login successful",
        }));
    } catch (error) {
        console.error("Error creating user:", error);
        socket.send(JSON.stringify({
            message: "login failed",
        }));
    }
});