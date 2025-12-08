import { Router } from "express";
import { obtenerUsuarios, obtenerUsuarioPorId, crearUsuario, editarUsuario, eliminarUsuario, loginUsuario } from "../Controllers/users.controller.js";
import { verifToken,checkeoAdmin } from "../Middleware/auth.js";
const router =  Router();

router.get("/",verifToken,checkeoAdmin,obtenerUsuarios)
router.get("/:id",verifToken, checkeoAdmin ,obtenerUsuarioPorId)
router.post('/', crearUsuario);
router.post('/login', loginUsuario);// ruta para login  
router.patch('/:id',verifToken, checkeoAdmin, editarUsuario)
router.delete('/:id',verifToken,checkeoAdmin, eliminarUsuario)

export default router

