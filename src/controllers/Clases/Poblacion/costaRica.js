class costarricense {
    constructor(nombre, edad, comida, apellido) {
        this.nombre=nombre
        this.edad=edad
        this.comida=comida
        this.apellido=apellido
    }

    fraseCaracteristica() {
        console.log("Pura Vida");
    }
    comidaFavorita() {
        console.log("Su comida favorita es "+ this.comida);

    }
}

export default costarricense