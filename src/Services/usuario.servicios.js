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
     const ref = doc(db,"usuario",id)
    const snap = await getDoc(ref)

    if(!snap.exists()) return null;

    const {password, ...usuarioData} = snap.data();
    return {id: snap.id, ...usuarioData}
 }
   
export const crearUsuarioServicio = async (data) => {
    const { nombre, email, password, rol,} = data;

  if (!email || !password) {
    throw new Error("Email y contraseña son obligatorios");
  }

  const q = query(
    collection(db, "usuarios"),
    where("email", "==", email)
  );

  const existe = await getDocs(q);
  if (!existe.empty) {
    throw new Error("El correo electrónico ya está registrado");
  }

  const hasheoPassword = await bcrypt.hash(password, 10);

  const nuevoUsuario = {
    nombre,
    email,
    password: hasheoPassword,
    rol: rol || "Sin rol",  
  };

  const ref = await addDoc(collection(db, "usuarios"), nuevoUsuario);

  const { password: _, ...usuario} = nuevoUsuario;

  return { id: ref.id, ...usuario };
}   
export const verificarUsuarioServicio = async ({email, password}) => {
    const q = query(
    collection(db,"usuarios"),
    where("email", "==" , email)
  );
  const snap = await getDocs(q)

  if(snap.empty) throw new Error("Usuario no encontrado")

  const userDoc = snap.docs[0];
  const usuario = userDoc.data();

  const valid = await bcrypt.compare(password, usuario.password)

  if(!valid) throw new Error("La contraseña es incorrecta")

  const {password: _ , ...userSafe} = usuario
  return {id: userDoc.id, ...userSafe}
}


export const editarUsuarioServicio = async(id,data) => {
     const ref = doc(db, "usuarios", id);
  const snap = await getDoc(ref);

  if (!snap.exists()) return null;

  const anterior = snap.data();

  let nuevoPassword = anterior.password;
  if (data.password) {
    nuevoPassword = await bcrypt.hash(data.password, 10);
  }

  const actualizado = {
    nombre: data.nombre || anterior.nombre,
    email: data.email || anterior.email,
    password: nuevoPassword,
    rol: data.rol || anterior.rol,
  };

  await updateDoc(ref, actualizado);// actualizo el documento en la base de datos

  const { password, ...safeUser } = actualizado;
  return { id, ...safeUser };
}
export const eliminarUsuarioServicio =async(id) =>{
    const ref = doc(db, "usuarios", id);
  const snap = await getDoc(ref);

  if (!snap.exists()) return null;

  const usuario = snap.data();

  await deleteDoc(ref);

  const { password, ...safeUser } = usuario;
  return { id, ...safeUser };
}
//clase 16 1.09