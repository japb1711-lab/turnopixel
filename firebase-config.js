/**
 * TurnoPixel - Configuración de Google Firebase (Firestore en tiempo real)
 * -----------------------------------------------------------------------
 * Opción A (recomendada): Pega aquí los datos de Firebase Console ->
 *   Configuración del proyecto -> Tus apps -> App Web (</>).
 *   Puedes usar un proyecto nuevo o tu proyecto existente de CrecePixel
 *   (TurnoPixel usa la colección separada "turnopixel_families" para no mezclar datos).
 *
 * Opción B: También puedes dejarlo vacío y pegar firebaseConfig directamente
 *   dentro de la app en: Ajustes -> Firebase Nube (se guarda en el celular).
 *
 * IMPORTANTE: En Firebase Console activa:
 *   1. Build -> Authentication -> Sign-in method -> Anónimo (Habilitar)
 *   2. Build -> Firestore Database -> Crear base de datos -> Reglas de firestore.rules
 */
window.TURNOPIXEL_CONFIG = {
  // Código único de la familia (debe ser IDÉNTICO en ambos celulares)
  familyId: "paredes-leon-2026",

  // PIN opcional (déjalo vacío "" si no quieres pedir PIN en cada celular)
  pin: "",

  // Configuración de tu app Web en Firebase Console:
  firebaseConfig: {
    apiKey: "AIzaSyAwgs4ixBYiAvc0eOGbZkcCwSLrrxzxM4A",
    authDomain: "turnopixel.firebaseapp.com",
    projectId: "turnopixel",
    storageBucket: "turnopixel.firebasestorage.app",
    messagingSenderId: "229722832272",
    appId: "1:229722832272:web:ce630f93650149ddd6c715"
  }
};
