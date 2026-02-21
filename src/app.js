import express from 'express';
import cookiesparser from 'cookie-parser';
import "dotenv/config"
import cors from "cors"
import userRouter from "./Routes/users.routes.js"
import productosRouter from "./Routes/productos.routes.js"
const app = express()

app.use(express.static('public')) // middleware para archivos estaticos
app.use(cors()) // middleware de cors para permitir solicitudes desde otros dominios
app.use(express.json()) // middleware para parsear el body de las solicitudes como JSON
app.use(cookiesparser()) // middleware para parsear cookies
app.use(["/users","/usuarios"],userRouter ) 
app.use(["/products","/productos"],productosRouter)

app.use((req, res, next) => {// middleware para manejar rutas no definidas, 
  res.status(404).send('Recurso no encontrado o ruta inválida');
});
//habilitar CORS para tu frontend
app.use(cors({ origin: "http://localhost:5173" })); // si usás Vite
// o si usás CRA: "http://localhost:3000"

app.use(express.json());








const PORT = process.env.PORT || 3001

app.listen(PORT,()=> console.log(`http://localhost:${PORT}`))
