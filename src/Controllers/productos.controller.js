import { crearProductoServicio, editarProductoServicio, eliminarProductoServicio, obtenerProductoPorIdServicio, obtenerProductosServicio, reemplazarProductoServicio } from "../Services/producto.services.js"

export const obtenerProductos = async(req,res) =>{
    try { 
        const productos =  await obtenerProductosServicio()
          res.status(200).json({productos:productos})
    } catch (error) {
         res.status(500).json({mensaje: "error del servidor, al obtener productos", error: error.message})
    }
   
}

export const obtenerProductoPorId = async(req,res) =>{
    try{
    const{id} = req.params //   obtengo el id de los parametros de la url
    const producto = await obtenerProductoPorIdServicio(id)
    if(!producto) {
        return res.status(404).json({mensaje: "producto no existe", error: error.mensaje});
        }
           res.status(200).json(producto)
    }
    catch (error){
        res.status(500).json({mensaje: "error del servidor, al obtener producto por id",error: error.message })
    }
}
export const crearProducto = async (req,res) =>{
    try{
            const {nombre, precio, stock,descripcion,categoria} = req.body;// desestructuro el body para obtener los datos del nuevo producto
            // Validación básica
            if (!nombre || !precio || !stock || !descripcion || !categoria) {
            return res.status(400).json({ error: "Todos los campos son obligatorios" });
            }
            const nuevoProducto = await crearProductoServicio({nombre, precio, stock, descripcion,categoria})// llamo a la funcion del servicio para crear el producto
            res.status(201).json({
            mensaje: "Producto creado correctamente",
            productoCreado: nuevoProducto
        });
    } catch (error){
        res.status(500).json({mensaje: "error al crear nuevo producto", error: error.message}) 
    }
}

export const reemplazarProducto = async (req,res) =>{
    try{ 
    const {id} = req.params
    const { nombre, precio, stock, descripcion, categoria} = req.body
    if (!nombre || !precio || !stock || !descripcion || !categoria) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }
    const productoReemplazar = await reemplazarProductoServicio(id,{nombre,precio, stock, descripcion, categoria})//aca traigo el id y los datos del body
     if (!productoReemplazar) {
      return res.status(404).json({ mensaje: "Producto no encontrado" });
    }
    res.status(200).json({
        mensaje: "producto reemplazado correctamente",
        producto:productoReemplazar
    })} catch (error){
        res.status(500).json({mensaje:"error del servidor, no se pudo reemplazar el producto", error: error.message})
    }

}
// PATCH es lo más usado para edición parcial,

export const editarProductoPorId = async(req,res) =>{
    try{ 
    const {id} = req.params
    const campos = req.body// extraigo los datos del body
    if (!campos || Object.keys(campos).length === 0) {// verifico que el body no esté vacío
  return res.status(400).json({ error: "Debes enviar al menos un campo para actualizar" });
}

    const productoAEditar = await editarProductoServicio(id, campos)
    if (!productoAEditar) {
  return res.status(404).json({ error: "Producto no encontrado" });
}

    res.status(200).json({
        mensaje: "producto editado correctamente",
        producto: productoAEditar
    })
    } catch (error){

        res.status(500).json({error: "error del servidor, al editar producto", mensaje: error.message})   
    }
}    


export const eliminarProductoPorId = async (req,res) => {
    try{
        const {id} = req.params
        const productoEliminado = await eliminarProductoServicio(id)
        if (!productoEliminado) {
        return res.status(404).json({ error: "Producto no encontrado" });
        }
        res.status(200).json({
            mensaje: "producto eliminado correctamente",
            producto: productoEliminado
        })
    }
    catch (error){
        res.status(500).json({mensaje:"error del servidor, al eliminar producto", error: error.message})
    }
}
