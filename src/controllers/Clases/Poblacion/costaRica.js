class costarricense {
    constructor(nombre, edad, comida, apellido) {
        this.nombre=nombre
        this.edad=edad
        this.comida=comida
        this.apellido=apellido
    }
    saludar(){
        console.log("Hola soy " + this.nombre + " "+ this.apellido);
        
    }

    presentacion(){
        console.log("Tengo " + this.edad + " años");
    }

    fraseCaracteristica() {
        console.log("Frase más usada: " + " Pura Vida");
    }
    comidaFavorita() {
        console.log("Mi comida favorita es "+ this.comida);

    }
}

export default costarricense