import Perros from "../controllers/Clases/perros.js";

const perro1 = new Perros("Firulais", "Criollo", 2, "Guau Guau", "Correr", "Café y Blanco");

console.log(perro1);
perro1.onomatopeya();
perro1.movimiento();
perro1.ladrar();

const perro2 = new Perros("Bobby", "French Poodle", 2, "Guau Guau", "Correr", "Blanco");

console.log(perro2);
perro2.onomatopeya();
perro2.movimiento();
perro2.ladrar();

const perro3 = new Perros("Max", "Pastor Alemán", 2, "Guau Guau", "Correr", "Gris");

console.log(perro3);
perro3.onomatopeya();
perro3.movimiento();
perro3.ladrar();

const perro4 = new Perros("Rocky", "Doberman", 2, "Guau Guau", "Correr", "Negro");

console.log(perro4);
perro4.onomatopeya();
perro4.movimiento();
perro4.ladrar();
