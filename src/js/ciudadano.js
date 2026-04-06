import provincia from "../controllers/Clases/Poblacion/provincia.js"

const persona1 = new provincia("Roberto", 37, "gallo pinto", "Elizondo", 1, "morado", "San José")
console.log(persona1);
persona1.saludar()
persona1.presentacion()
persona1.fraseCaracteristica();
persona1.colorCaracteristico();
persona1.comidaFavorita();
persona1.numeroCedula();

const persona2 = new provincia("Andrés", 19, "ramen", "Villalobos", 6, "naranja", "Puntarenas")
console.log(persona2);
persona2.saludar()
persona2.presentacion()
persona2.fraseCaracteristica();
persona2.colorCaracteristico();
persona2.comidaFavorita();
persona2.numeroCedula();

const persona3 = new provincia("Fiorella", 31, "chocolate", "Latino", 5, "verde", "Guanacaste")
console.log(persona3);
persona3.saludar()
persona3.presentacion()
persona3.fraseCaracteristica();
persona3.colorCaracteristico();
persona3.comidaFavorita();
persona3.numeroCedula();