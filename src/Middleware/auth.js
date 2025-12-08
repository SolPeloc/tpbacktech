import jwt from "jsonwebtoken";


export const verifToken = (req, res, next) =>{
    const authHeader = req.headers.authorization; // verifico si existe el header de autorizacion
    if(!authHeader){
        return res.status(401).json({message: "No autorizado"})
    }
  const token = authHeader.split(" ")[1]; // obtengo el token del header
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // verifico el token
    req.user = decoded; // agrego el usuario al request
    next(); // paso al siguiente middleware
  } catch (error) {
    return res.status(401).json({message: "Token no válido"})
  }
  
}
export const checkeoAdmin = (req,res,next) => {
    if(req.user && req.user.rol === 'admin'){
        next()
    } else {
        res.status(403).json({msj:"acceso denegado"})
    }
}