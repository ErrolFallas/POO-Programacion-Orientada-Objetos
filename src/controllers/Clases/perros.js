import Animales from "./animales.js";

class Perros extends Animales {
    constructor(nombre, raza, edad, sonido, movilidad, color) {
        super(nombre, raza, edad, sonido, movilidad)
        this.color = color
    }

    ladrar() {
        console.log("El perro hace: Guau Guau")
    }
}

export default Perros

