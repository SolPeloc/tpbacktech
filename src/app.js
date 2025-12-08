import express, { Router } from 'express';

import "dotenv/config"
import cors from "cors"
import userRouter from "./Routes/users.routes.js"
import productosRouter from "./Routes/productos.routes.js"
const app = express()

app.use(express.static('public')) // middleware para archivos estaticos
app.use(cors()) // middleware de cors para permitir solicitudes desde otros dominios
app.use(express.json()) // middleware para parsear el body de las solicitudes como JSON

app.use(["/users","/usuarios"],userRouter ) 
app.use(["/products","/productos"],productosRouter)

app.use((req, res, next) => {// middleware para manejar rutas no definidas, 
  res.status(404).send('Recurso no encontrado o ruta inválida');
});








const PORT = process.env.PORT || 3001

app.listen(PORT,()=> console.log(`http://localhost:${PORT}`))
