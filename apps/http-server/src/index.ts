import  express from "express";
import { client } from "@repo/db/client";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.post("/register", async (req, res) => {
const email = req.body.email;
const password = req.body.password;
const user = await client.user.create({    
  data: {
    email : email,
    password : password,
  },
});
res.json({
        message: "signup successful",
        id: user.id,
});

});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});