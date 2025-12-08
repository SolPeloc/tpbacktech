
import {db} from "../Firebase/config.js"
import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc,setDoc} from "firebase/firestore"

export const obtenerProductosServicio = async() =>{
    const snapshot = await getDocs (collection (db, "productos")) // obtengo los documentos de la coleccion productos
    return snapshot.docs.map(doc => ({id: doc.id, ...doc.data()})) // mapeo los documentos para devolver un array de productos con su id y datos
   
}

export const obtenerProductoPorIdServicio = async(id) =>{
    const snapshot = await getDoc (doc (db, "productos", id)) // obtengo el documento de la coleccion productos por id
    if(!snapshot.exists()){
        return null
    }
    const producto = {id: snapshot.id, ...snapshot.data()}
    return producto
}

export const crearProductoServicio = async ({ nombre, precio, stock }) => {
  // Creamos el documento en la colección "productos"
  const docRef = await addDoc(collection(db, "productos"), {
    nombre,
    precio,
    stock
  });

  // Devolvemos el id generado y los datos
  return { id: docRef.id, nombre, precio, stock };
};

export const reemplazarProductoServicio = async (id, { nombre, precio, stock }) => {
  // referencia al documento con ese id
  const ref = doc(db, "productos", id);

  // setDoc sobrescribe todo el documento con los nuevos datos
  await setDoc(ref, { nombre, precio, stock });

  // devolvemos el objeto actualizado
  return { id, nombre, precio, stock };
};

export const editarProductoServicio = async (id, campos) => {
  const ref = doc(db, "productos", id);

  // updateDoc solo cambia los campos que le pasás
  await updateDoc(ref, campos);

  return { id, ...campos };
};

 export const eliminarProductoServicio = async (id) => {
  // referencia al documento dentro de la colección "productos"
  const ref = doc(db, "productos", id);

  // elimina el documento
  await deleteDoc(ref);

  // devolvemos un mensaje de confirmación
  return { message: `Producto  ${id} eliminado` };
};


//minuto  30
 