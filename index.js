const [ ,  , method, resource, ...params ] = process.argv; //

// define API base URL
const API_BASE_URL = 'https://68227dd0b342dce8004e5e70.mockapi.io/productos-ecommerce';
// función genérica para hacer peticiones a la API
async function fetchAPI(endpoint, options = {}) {
    try{
        const respuesta = await fetch(`${API_BASE_URL}${endpoint}`,options)
        if(!respuesta.ok){
            throw new Error(`Error HTTP: ${respuesta.status} - ${respuesta.statusText}`);
        }
        const data = await respuesta.json()
        return data
    }
    catch(error){
        console.error('❌ Error en la petición:', error.message)
    }
}


//funcion para obtener todos los productos
async function ObtenerProductos() {
    try {
        const productos = await fetchAPI("/productos");
     
        console.log(`productos:${JSON.stringify(productos,null,2)}`);
    } catch (error) {
        console.error('Error al traer los productos:', error);
    }
}
//ObtenerProductos()
// 

async function ObtenerProductoPorID(id){
    if(isNaN(id)){
    console.error("El id del producto debe ser un número")
     process.exit(1)
}
    try {
     const producto = await fetchAPI(`/productos/${id}`);
   
     console.log(`producto por id: ${JSON.stringify(producto,null,2)}`)

    } catch (error) {
        console.log("error al traer el producto")
    }
}

//ObtenerProductoPorID(21)


async function AgregarProducto(nombre, precio, stock,imagen,categoria){


    const precioValido = parseFloat(precio)// lo parseo porque el valor viene como string
    if (isNaN(precioValido) || precioValido<=0){
      console.log("valor inválido,el precio deber ser un valor mayor a 0")
     process.exit(1)//salimos de consola
    }
    const stockValido = parseInt(stock)
    if(isNaN(stockValido)|| stockValido <= 0){
         console.error("valor inválido,el stock deber ser un valor mayor a 0")
         process.exit(1)
    }
    const nuevoProducto = {
    nombre,
    precio:precioValido,
    stock:stockValido,
    imagen,  //https://www.istockphoto.com/photo/clothes-gm1195412386-340718414",
    categoria,
}
const options={
                method:'POST',
                headers: {
                'Content-Type': 'application/json',
                },
                body: JSON.stringify(nuevoProducto)// aca
}


    try {
        const resultado = await fetchAPI("/productos",options);
            console.log(`producto agregado:${JSON.stringify(resultado,null,2)}`) //muestro en consola la respuesta
        
    } catch (error) {
        console.log("error al agregar el producto")
    }

}

//AgregarProducto(nuevoProducto) // 

async function EliminarProducto(id){
if(isNaN(id)){
    console.error("El id del producto debe ser un número")
     process.exit(1)
}
    const options={
        method: 'DELETE'
    }
  try {
    const productoAEliminar= await fetchAPI(`/productos/${id}`,options)
   
    console.log(`producto eliminado: ${JSON.stringify(productoAEliminar,null,2)}`)
  } catch (error) {
    console.log(`error al eliminar el producto ${id}`)
  }
}

function showHelp() {
  console.log(`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    🛍️  GESTOR DE PRODUCTOS - FAKE STORE API
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 COMANDOS DISPONIBLES:

📦 Consultar todos los productos:
   npm run start GET productos
  


🔍 Consultar producto específico:
   npm run start GET productos/<productId>
   Ejemplo: npm run start GET productos/25

➕ Crear nuevo producto:
   npm run start POST productos <nombre> <precio> <stock>   <categoria> <img>
   Ejemplo: npm run start POST productos "Remera sheein" 20000 10  http://www.ejemplo.com/img.png lisa

🗑️  Eliminar producto:
   npm run start DELETE productos/<productId>
   Ejemplo: npm run start DELETE productos/25

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  `);
}



async function processComando(){
  if(!method ||!resource){
    showHelp()
    process.exit(1)
  }

 const httpMetodo= method.toUpperCase()// lo paso a mayusculas para comparar
 switch(httpMetodo) {
        case 'GET':
            if(resource.includes('/')) {
                const [, id] = resource.split('/');//
                await ObtenerProductoPorID(id);
            } else if (resource === 'productos'){
                await ObtenerProductos();
            } else {
                console.error('❌ Recurso no válido. Usa "productos" o "productos/<id>"');
                process.exit(1);
            }
            break;

            case 'POST':
            if (resource === 'productos') {
            const [nombre, precio, stock, categoria, imagen] = params;
        
            if (!nombre || !precio ||!stock || !categoria || !imagen) {
                console.error('❌ Faltan parámetros. Uso: npm run start POST products <nombre> <precio> <stock>  <categoria> <imagen>');
                process.exit(1);
            }
        
            await AgregarProducto(nombre, precio, stock,categoria, imagen);
            } else {
                console.error('❌ Recurso no válido. Usa "productos"');
                process.exit(1);
            }
            break;

    case 'DELETE':
      if (resource.includes('/')) {
        const [, id] = resource.split('/');
        await EliminarProducto(id);
      } else {
        console.error('❌ Debes especificar el ID del producto. Uso: npm run start DELETE productos/<id>');
        process.exit(1);
      }
      break;

    default:
      console.error(`❌ Método HTTP no soportado: ${httpMetodo}`); 
      console.log('Métodos disponibles: GET, POST, DELETE');
      process.exit(1);
    }

}
processComando();
