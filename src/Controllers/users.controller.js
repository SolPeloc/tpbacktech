import { crearUsuarioServicio, editarUsuarioServicio, eliminarUsuarioServicio, obtenerUsuarioPorIdServicio,obtenerUsuariosServicio,  verificarUsuarioServicio } from "../Services/usuario.servicios.js";
import jwt from "jsonwebtoken";


export const obtenerUsuarios = async (req, res) =>{
 try{
    const listaUsuarios = await obtenerUsuariosServicio()
    res.status(200).json(listaUsuarios)
 }
 catch(error) {
    res.status(500).json({message: error.message} )
 }
}

export const obtenerUsuarioPorId = async (req, res) =>{
    try {
        const {id} = req.params //
        const usuario = await obtenerUsuarioPorIdServicio(id)
        if(!usuario){
            return res.status(404).json({message: "usuario no encontrado"})
        }
        res.status(200).json(usuario)
    } catch (error) {
         res.status(500).json({message: error.message} )
    }
}

export const crearUsuario = async (req, res) => {
    try {
        const data = req.body
        const nuevoUsuario = await crearUsuarioServicio(data)
        res.status(201).json({
            mensaje: "usuario creado correctamente",
            nuevoUsuario
        })
    } catch (error) {
         res.status(500).json({message: error.message} )
    }
}
// export const reemplazarUsuario = async (req, res) => {
//         try {
//             const {id} = req.params
//             const{nombre, email, rol } = req.body
//             const usuarioReemplazado =await reemplazarUsuarioServicio(id,{nombre,email,rol})
//             if (!usuarioReemplazado) {
//             return res.status(404).json({ mensaje: "Usuario no encontrado" });
// }

//             res.status(200).json({
//                 mensaje: "usuario reemplazado",
//                 usuarioReemplazado
//             })
//         } catch (error) {
//             res.status(500).json({message: error.message} )
//         }
//     }

export const editarUsuario = async (req, res) => {
    try {
        const {id} = req.params
        const{nombre,email, rol} = req.body
        const usuarioEditado = await editarUsuarioServicio(id,{nombre,email, rol})
        if(!usuarioEditado){
            return res.status(404).json({message: "usuario no encontrado"})
        }
        res.status(200).json({
            mensaje: "usuario editado correctamente",
            usuarioEditado
        })
    }
    catch (error){
  res.status(500).json({message: error.message} )
    }
}
export const loginUsuario = async (req, res) =>{
    try {
        const {email, password} = req.body 
       const usuarioVerificado = await verificarUsuarioServicio({email,password})
       const tokenPayload = { // payload del token
        id: usuarioVerificado.id, 
        nombre: usuarioVerificado.nombre,
        email: usuarioVerificado.email,
        rol: usuarioVerificado.rol
       }
       const token = jwt.sign(tokenPayload, process.env.JWT_SECRET, {expiresIn: "1h"}) // genero el token
       res.status(200).json({
        mensaje: "login exitoso",
        token,
        usuarioVerificado
       })
    }
      catch (error) {
        res.status(401).json({message: error.message} )
    }
}


export const eliminarUsuario = async (req, res) =>{
    try {
        const {id} = req.params
        const usuarioEliminado = await eliminarUsuarioServicio(id)
        if(!usuarioEliminado){
            return res.status(404).json({message: "usuario no encontrado"})
        }
        res.status(200).json({
            mensaje: "usuario elimnado",
            usuarioEliminado
        })
    } catch (error) {
        res.status(500).json({message: error.message} )
    }
}