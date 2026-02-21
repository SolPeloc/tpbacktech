export class Productos{
    constructor(id, nombre, precio, descripcion, categoria, stock){
        this.id  = id
        this.nombre = nombre
        this.precio = precio
        this.descripcion = descripcion || ""
        this.categoria = categoria ||""
        this.stock = stock
        this.imagen = imagen || ""
    }
}

//aca creo la clase Productos con su constructor y atributos,
//luego la exporto para usarla en otros archivos
//en el servcio de productos puedo crear instancias de esta clase para manejar los productos como objetos.
//ej: const nuevoProducto = new Productos(1, "Producto1", 100, "Descripcion del producto 1", "Categoria1", 10);