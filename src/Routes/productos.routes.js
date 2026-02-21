import { Router } from "express";
import { obtenerProductos,obtenerProductoPorId, crearProducto, reemplazarProducto, eliminarProductoPorId, editarProductoPorId } from "../Controllers/productos.controller.js";
import { checkeoAdmin, verifToken } from "../Middleware/auth.js";

const router = Router()

router.get("/", obtenerProductos )

router.get("/:id", obtenerProductoPorId)

router.post("/", verifToken, checkeoAdmin, crearProducto)
router.put("/:id", verifToken, checkeoAdmin, reemplazarProducto)

router.patch("/:id", verifToken, checkeoAdmin, editarProductoPorId)

router.delete("/:id",verifToken, checkeoAdmin, eliminarProductoPorId)

export default router