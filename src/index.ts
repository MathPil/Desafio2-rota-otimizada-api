import { connectDB } from "./db";
import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(
  express.urlencoded({
    extended: true,
  })
);

app.get("/", (req, res) => {
  res.json({ message: "API está funcionando!" });
});

connectDB()
app.listen(port,()=>{
  console.log(`🚀 Servidor rodando em http://localhost:${port}`);
});
