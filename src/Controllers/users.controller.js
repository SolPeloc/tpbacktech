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
// Login de usuario para iniciar sesion en la aplicacion  
// , generacion de token JWT
export const loginUsuario = async (req, res) =>{
    try {
        const {email, password} = req.body 
       const usuarioVerificado = await verificarUsuarioServicio({email,password})// verifico el usuario con el servicio
      // si el usuario es verificado, genero el token JWT
      //usuarioVerificado tiene toda la info del usuario{ id:1, nombre:"sol", email:", rol:"admin"}
      
      // genero el payload del token con la informacion del usuario
      // osea que quiero incluir en el token para que pueda ser usado en las rutas protegidas y  asi 
      //verificar el rol del usuario por ejemplo
       const tokenPayload = { 
        id: usuarioVerificado.id, 
        nombre: usuarioVerificado.nombre,
        email: usuarioVerificado.email,
        rol: usuarioVerificado.rol
       }
       // genero el token con la informacion del usuario, la clave secreta y el tiempo de expiracion
       const token = jwt.sign(tokenPayload, process.env.JWT_SECRET, {expiresIn: "1h"}) // genero el token
       // envio la respuesta con el token y la info del usuario verificado
           // aca envio dos cosas, el token a la cookie y la respuesta al front de login exitoso
        res.cookie("token", token,{
        httpOnly: true,
        secure: false, // cambiar a true en produccion con https
        sameSite: "strict", // para evitar ataques CSRF
        maxAge: 3600000 // 1 hora para que el token caduque
        })
       res.status(200).json({
        mensaje: "login exitoso",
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