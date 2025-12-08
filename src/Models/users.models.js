import fs from "fs";
import bcrypt from "bcrypt";
import path from "path";
import { fileURLToPath } from "url";
const _fileName = fileURLToPath(import.meta.url);// __filename en ES modules, obtengo la ruta del archivo actual

const _dirName = path.dirname(_fileName);// __dirname en ES modules, obtengo el directorio del archivo actual
// Ruta del archivo
const FILE_PATH = path.join(_dirName, "../Models/usuarios.json");//ruta absoluta al archivo usuarios.json

// Leer usuarios desde archivo/base de datos
export const leerUsuarios = () => {
  try {
    const data = fs.readFileSync(FILE_PATH, "utf-8");//uso tray-catch por si el archivo no existe, le paso un encoding para que me devuelva un string
    return JSON.parse(data);//parseo el string a objeto
  } catch (error) {
    console.log("No se pudo leer usuarios.json, iniciando vacío");
    return [];//si no existe el archivo, devuelvo un array vacío
  }
};

// Guardar usuarios en archivo
export const guardarUsuarios = (usuarios) => {
  fs.writeFileSync(FILE_PATH, JSON.stringify(usuarios, null, 2));//escribo el archivo con los usuarios, stringify convierte el objeto a string, null y 2 son para dar formato legible
};

// Crear usuario
export const crearUsuarioServicio = (nombre, email, rol, password) => {
  const usuarios = leerUsuarios();

  // Generar id nuevo
  const idNuevo = usuarios.length ? usuarios[usuarios.length - 1].id + 1 : 1;

  // Hashear contraseña
  const hash = bcrypt.hashSync(password, 10);

  const nuevoUsuario = {
    id: idNuevo,
    nombre,
    email,
    rol,
    password: hash
  };

  usuarios.push(nuevoUsuario);
  guardarUsuarios(usuarios);

  // Devolver sin password
  const { password: _, ...usuarioSinPassword } = nuevoUsuario;
  return usuarioSinPassword;
};






