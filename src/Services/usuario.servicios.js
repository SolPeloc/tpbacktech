import bcrypt  from  "bcrypt"// si quiero hashear contraseñas
import {collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc,setDoc, query, where } from "firebase/firestore"
import { db } from "../Firebase/config.js"


 export const obtenerUsuariosServicio =async () =>{
 const snapshot = await getDocs(collection(db,"usuarios"))
  return snapshot.docs.map(d => {
    const {password, ...u} = d.data();
    return {id:doc.id, ...u}
  
  })
}
 export const obtenerUsuarioPorIdServicio = async(id) => {
     const ref = doc(db,"usuario",id)// establezco la referencia al documento
    const snap = await getDoc(ref) // obtengo el documento, en este caso el usuario

    if(!snap.exists()) return null;// si no existe el usuario retorno null

    const {password, ...usuarioData} = snap.data();// destructuro para no devolver la contraseña
    return {id: snap.id, ...usuarioData}// retorno el usuario sin la contraseña
 }
   
export const crearUsuarioServicio = async (data) => {
    const { nombre, email, password, rol,} = data;// destructuro los datos del usuario que recibo

  if (!email || !password) { // verifico que existan email y contraseña
    throw new Error("Email y contraseña son obligatorios");
  }

  const q = query(   // creo una consulta para verificar si el email ya existe
    collection(db, "usuarios"),// coleccion de usuarios
    where("email", "==", email) // condicion de que el email sea igual al que recibo
  );

  const existe = await getDocs(q);//  Si existe algun documento que cumpla con la condicion
  if (!existe.empty) { // si la consulta no esta vacia, es decir, si ya existe un usuario con ese email
    throw new Error("El correo electrónico ya está registrado");
  }

  const hasheoPassword = await bcrypt.hash(password, 10); // hasheo la contraseña
// creo el nuevo usuario con los datos recibidos y la contraseña hasheada
  const nuevoUsuario = {
    nombre,
    email,
    password: hasheoPassword,
    rol: rol || "Sin rol",  
  };

  const ref = await addDoc(collection(db, "usuarios"), nuevoUsuario); // agrego el nuevo usuario a la coleccion de usuarios

  const { password: _, ...usuario} = nuevoUsuario;// destructuro para no devolver la contraseña

  return { id: ref.id, ...usuario };//  retorno el nuevo usuario sin la contraseña
}   
export const verificarUsuarioServicio = async ({email, password}) => {
    const q = query( // creo una consulta para verificar si el email existe
      //query es una funcion que permite crear consultas complejas en firestore
    collection(db,"usuarios"),// coleccion de usuarios
    where("email", "==" , email) //- define el filtro: solo documentos cuyo campo email sea igual al valor recibido.
  );
  //q, es la consulta que se va a ejecutar
  //getdocs = obtiene los documentos que cumplen con la condicion, la condicion es "q". con getdocs ejecuto la consulta a la db. 
  // devuelve una promesa, un objeto que contiene los documentos que cumplen con la condicion
  const snap = await getDocs(q) // obtengo los documentos(objeto) que cumplen con la condicion, que tiene mucha info
  // 
  //→ te dice si no encontró nada. empty
  if(snap.empty) throw new Error("Usuario no encontrado")// si la consulta esta vacia, es decir, si no existe un usuario con ese email
// snap.docs = los documentos que efectivamente cumplen la condición.
/*QuerySnapshot {
  size: 1,                // cantidad de documentos encontrados
  empty: false,           // indica si no encontró nada
  docs: [                 // array de documentos
    QueryDocumentSnapshot {
      id: "abc123",       // ID del documento en Firestore
      metadata: { ... },  // info interna de Firestore
      data: [Function],   // método para obtener los datos
    }
  ]
}
 */
  const userDoc = snap.docs[0];// obtengo el primer documento que cumple con la condicion
  const usuario = userDoc.data();// obtengo los datos del usuario
  //- Con .data() accedés al contenido real del documento (los campos que guardaste en Firestore).

  const valid = await bcrypt.compare(password, usuario.password)// comparo la contraseña recibida con la contraseña hasheada almacenada

  if(!valid) throw new Error("La contraseña es incorrecta")

  const {password: _ , ...userSafe} = usuario
  return {id: userDoc.id, ...userSafe}// retorno el usuario sin la contraseña, QUE SE VE ASI:
  // { id: "abc123", nombre: "Sol", email: "
}


export const editarUsuarioServicio = async(id,data) => {
     const ref = doc(db, "usuarios", id);// establezco la referencia al documento
  const snap = await getDoc(ref); // obtengo el documento

  if (!snap.exists()) return null;// si no existe el usuario retorno null

  const anterior = snap.data(); // obtengo los datos anteriores del usuario
// si se proporciona una nueva contraseña, la hasheo; de lo contrario, mantengo la anterior
  let nuevoPassword = anterior.password;
  if (data.password) { // si se proporciona una nueva contraseña
    nuevoPassword = await bcrypt.hash(data.password, 10);// hasheo la nueva contraseña

  }
// creo el objeto actualizado con los nuevos datos o los anteriores si no se proporcionan
  const actualizado = {
    nombre: data.nombre || anterior.nombre,
    email: data.email || anterior.email,
    password: nuevoPassword,
    rol: data.rol || anterior.rol,
  };

  await updateDoc(ref, actualizado);// actualizo el documento en la base de datos

  const { password, ...safeUser } = actualizado; // destructuro para no devolver la contraseña
  return { id, ...safeUser };   // retorno el usuario actualizado sin la contraseña
}
export const eliminarUsuarioServicio =async(id) =>{
    const ref = doc(db, "usuarios", id);// establezco la referencia al documento
  const snap = await getDoc(ref);

  if (!snap.exists()) return null;

  const usuario = snap.data();// obtengo los datos del usuario antes de eliminarlo

  await deleteDoc(ref);// elimino el documento de la base de datos
// destructuro para no devolver la contraseña, luego retorno el usuario eliminado sin la contraseña
  const { password, ...safeUser } = usuario;
  return { id, ...safeUser };
}
//clase 16 1.09