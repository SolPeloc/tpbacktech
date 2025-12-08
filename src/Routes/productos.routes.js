import { Router } from "express";
import { obtenerProductos,obtenerProductoPorId, crearProducto, editarProducto, eliminarProducto, reemplazarProducto } from "../Controllers/productos.controller.js";

const router = Router()

router.get("/", obtenerProductos )

router.get("/:id", obtenerProductoPorId)

router.post("/", crearProducto)
router.put("/:id", reemplazarProducto)

router.patch("/:id", editarProducto)

router.delete("/:id",eliminarProducto)

export default router