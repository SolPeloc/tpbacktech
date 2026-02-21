import jwt from "jsonwebtoken";

// Middleware para verificar el token JWT, cuando ya fue generado antes del acceso a rutas protegidas
export const verifToken = (req, res, next) =>{
 //Este middleware valida que la cookie tenga un token válido:
 /*Lo que hacés es verificar la firma interna del token con tu clave secreta.
Si la firma coincide y no está vencido, sabés que el token es auténtico y fue emitido por tu servidor.*/

     const tokenCookies = req.cookies.token; // obtengo el token de las cookies
    if(!tokenCookies){
        return res.status(401).json({message: "No autorizado"}) // si no existe el header, retorno un error 401
    }
   
  try {
    //aca el decoded es la info decodificada del token, que se obtiene al verificar el token con la clave secreta
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // verifico el token, usando la clave secreta
    // que cree yo para firmar el token, cualquier token que quiera verificar,
      /* decoded va a tener esta estructura:{
      userId: "123",
      email: "sol@example.com",
      iat: 1736240000,
      exp: 1736243600
    } , la info decodificada del token
*/
    req.user = decoded; // agrego el usuario al request, osea la info decodificada del token al req
    // para que pueda ser usada en los siguientes middlewares o rutas protegidas,
    //  

    next(); // paso al siguiente middleware
  } catch (error) {
    return res.status(401).json({message: "Token no válido"})
  }
  
}
// Middleware para verificar si el usuario tiene rol de admin
//utilizo el req.user que fue agregado en el middleware verifToken
//para verificar si el usuario tiene rol de admin
export const checkeoAdmin = (req,res,next) => {
  // verifico si el usuario existe y si su rol es admin
    if(req.user && req.user.rol === 'admin'){
        next()
    } else {
        res.status(403).json({msj:"acceso denegado"})
    }
}

