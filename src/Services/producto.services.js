
import {db} from "../Firebase/config.js"
import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc,setDoc} from "firebase/firestore"
import{ Productos} from "../Models/productos.models.js"

const coleccionProductos = collection (db, "productos")//referencia a la coleccion productos en firestore

export const obtenerProductosServicio = async() =>{
    const snapshot = await getDocs (coleccionProductos) // obtengo los documentos de la coleccion productos
    if (snapshot.empty) return [] // si no hay documentos, devuelvo un array vacío
    return snapshot.docs.map(doc => ({id: doc.id, ...doc.data()})) // mapeo los documentos para devolver un array de productos con su id y datos
     //return snaphot.docs.map(doc => ({ new Productos (doc.id, ...doc.data())})) // mapeo los documentos para devolver un array de productos como instancias de la clase Productos
}

export const obtenerProductoPorIdServicio = async(id) =>{
    const snapshot = await getDoc (doc (coleccionProductos, id)) // obtengo el documento de la coleccion productos por id
                       //getDoc recibe la referencia al documento que quiero obtener, y doc recibe la referencia a la coleccion y el id del documento
    if(!snapshot.exists()){
        return null
    }
    const producto = {id: snapshot.id, ...snapshot.data()}
    return producto
}

export const crearProductoServicio = async ({ nombre, precio, stock, descripcion, categoria}) => {//de esta forma desestructuro el objeto que recibo como parametro
  // Creamos el documento en la colección "productos"
  const docRef = await addDoc(coleccionProductos, {      //recibe la referencia a la colección y los datos del nuevo producto( )
    nombre,
    precio,
    stock,
    descripcion: "", // valor por defecto
    categoria: ""   // valor por defecto
  });

  // Devolvemos el id que ya viene generado por Firestore junto con los datos del nuevo producto
  return { id: docRef.id, nombre, precio, stock, descripcion, categoria};
};

export const reemplazarProductoServicio = async (id, { nombre, precio, stock, descripcion,categoria }) => {// 
  // referencia al documento con ese id
  const ref = doc(coleccionProductos, id);//doc recibe la referencia a la colección y el id del documento

  // setDoc sobrescribe todo el documento con los nuevos datos
  await setDoc(ref, { nombre, precio, stock, descripcion, categoria });

  // devolvemos el objeto actualizado
  return { id, nombre, precio, stock, descripcion, categoria};
};

export const editarProductoServicio = async (id, campos) => {
  const ref = doc(coleccionProductos, id);

  // updateDoc solo cambia los campos que le pasás
  await updateDoc(ref, campos);

  return { id, ...campos };
};

 export const eliminarProductoServicio = async (id) => {
  // referencia al documento dentro de la colección "productos"
  const ref = doc(coleccionProductos, id); 
  if(!ref.exists()) return null // verifico si el documento existe
  

  // elimina el documento
  await deleteDoc(ref);

  // devolvemos un mensaje de confirmación
  return { message: `Producto  ${id} eliminado` };
};



