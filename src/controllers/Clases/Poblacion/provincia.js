import costaRica from "./costaRica.js";

class provincia extends costaRica {

    constructor(nombre, edad, comida, apellido,cedulaInicio,color,ubicacion){
        super(nombre, edad, comida, apellido)
        this.cedulaInicio=cedulaInicio
        this.color=color
        this.ubicacion=ubicacion
    }

    colorCaracteristico(){
        console.log("Soy de " + this.ubicacion + " y el color caracteristico de mi provincia es " + this.color);
    }

    numeroCedula(){
        console.log("Mi cédula inicia con el número: " + this.cedulaInicio);
        
    }


}

export default provincia
