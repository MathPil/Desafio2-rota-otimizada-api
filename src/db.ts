import mongoose from "mongoose";
import dotenv from 'dotenv'

dotenv.config()

const mongoURI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/db-desafio2";
const connectDB = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log("Conectado ao MongoDB!");
  } catch (err) {
    console.log("Erro ao conectar ao  MongoDB", err);
    process.exit(1);
  }
};

export { connectDB };
export default mongoose;
