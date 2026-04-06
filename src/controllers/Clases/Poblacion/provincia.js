import costaRica from "./costaRica.js";

class provincia extends costaRica {

    constructor(nombre, edad, comida, apellido,cedulaInicio,color){
        super(nombre, edad, comida, apellido)
        this.cedulaInicio=cedulaInicio
        this.color=color
    }

    colorCaracteristico(){
        console.log("El color caracteristico de su provincia es " + this.color);
    }

    numeroCedula(){
        console.log("su cédula inicia con el número: " + this.cedulaInicio);
        
    }


}

export default provincia
