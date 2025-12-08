import { crearProductoServicio, editarProductoServicio, eliminarProductoServicio, obtenerProductoPorIdServicio, obtenerProductosServicio, reemplazarProductoServicio } from "../Services/producto.services.js"

export const obtenerProductos = async(req,res) =>{
    const lista =  await obtenerProductosServicio()
    res.status(200).json(lista)
}

export const obtenerProductoPorId = async(req,res) =>{
    try{
    const{id} = req.params //   obtengo el id de los parametros de la url
    const producto = await obtenerProductoPorIdServicio(id)
    if(!producto) {
        return res.status(404).json({error: "producto no existe"})
    }
    res.status(200).json(producto)
    } catch (error){
        res.status(500).json({error: "error del servidor"})
    }
}
export const crearProducto = async (req,res) =>{
    try{
    const {nombre, precio, stock} = req.body;// desestructuro el body para obtener los datos del nuevo producto
    // Validación básica
    if (!nombre || !precio || !stock) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    const nuevoProducto = await crearProductoServicio({nombre, precio, stock})
    res.status(201).json({
    mensaje: "Producto guardado correctamente",
   nuevoProducto
});
    } catch (error){
        res.status(500).json({error: error.message || "error del servidor"})
    }
}

export const reemplazarProducto = async (req,res) =>{
    try{ 
    const {id} = req.params
    const { nombre, precio, stock} = req.body
    if (!nombre || !precio || !stock) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }
    const productoReemplazar = await reemplazarProductoServicio(id,{nombre,precio, stock})
     if (!productoReemplazar) {
      return res.status(404).json({ mensaje: "Producto no encontrado" });
    }
    res.status(200).json({
        mensaje: "producto editado correctamente",
        producto:productoReemplazar
    })} catch (error){
        res.status(500).json({error: error.message || "error del servidor"})
    }

}
// PATCH es lo más usado para edición parcial,

export const editarProducto = async(req,res) =>{
    try{ 
    const {id} = req.params
    const campos = req.body// extraigo los datos del body
    if (!campos || Object.keys(campos).length === 0) {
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
    
        res.status(500).json({error: error.message || "error del servidor"})   
    }
}    


export const eliminarProducto = async (req,res) => {
    try{
    const {id} = req.params
     const productoEliminado = await eliminarProductoServicio(id)
     if (!productoEliminado) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.status(200).json({
        mensaje: "producto eliminado correctamente",
        producto: productoEliminado
    })}
    catch (error){
        res.status(500).json({error: error.message || "error del servidor"})   
    }
}
