class Animales {
    constructor(nombre, raza, edad, sonido, movilidad) {
        this.nombre = nombre
        this.raza = raza
        this.edad = edad
        this.sonido = sonido
        this.movilidad = movilidad
    }

    onomatopeya() {
        console.log("Este " + this.nombre + " hace el siguiente sonido " + this.sonido);
    }

    movimiento() {
        console.log("Hola, este es " + this.nombre + " y se moviliza " + this.movilidad);

    }
}

export default Animales
