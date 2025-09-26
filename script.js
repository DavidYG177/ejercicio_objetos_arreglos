// let nombre = prompt("Ingrese un nombre: ")
// let persona = {
//     nombre: nombre,
//     edad: 34,
//     profesion: "Desarrollador",
//     salario: 1400000,
//     trabajar: function () {
//         console.log("Estoy trabajando...")
//     },
//     pasatiempos: ["Escuchar musica", "Comprar Zapatos", "Viajar cada mes"],
//     tieneEmpleo: true,
//     ubicacion: {
//         latitud: 132423423452345,
//         longitud: 3412341234123412,
//         direccion: {
//             pais: "Colombia",
//             descripcion: {
//                 calle: 10,
//                 carrera: 10
//             }
//         }
//     }
// }
// console.log(persona)
// console.log(persona.ubicacion.direccion.pais)
// console.log(persona.pasatiempos[2])
// persona.trabajar()

// function validarMayoriaEdad() {
//     if (persona.edad >= 18) {
//         console.log("La persona es mayor de edad");
//     }
// }
// validarMayoriaEdad()


// let marca = prompt("Ingrese la marca del celular...")
// let memoria = prompt("Ingrese el almacenamiento...")
// let camara = prompt("Ingrese la resolución de la camara principal...")


// let celular = {
//     marca: marca,
//     memoria: memoria,
//     camara: camara
// }

// console.log(celular)

let estudiantes = [];



function registraEstudiante(){  // Funcion regular declarativa 
    let nombre = prompt("Ingrese el nombre del estudiante: ")
    let documento = prompt("Ingrese el documento del estudiante: ")
    let nota = prompt("Ingrese la nota del estudiante: ")
    let estudiante = {
        nombre,
        documento,
        nota
    }
    estudiantes.push(estudiante)
}

let buscarEstudiante = () => {

}

function filtrarEstudiantesGanaron(){

}

function filtrarEstudiantesConPlanMejoramiento(){

}

function filtrarEstudiantesPerdieron(){

}

let repetir = true
while(repetir){
    let opcion = prompt("Seleccione:\n1 - Registrar estudiante\n2 - Buscar estudiante\n3 - Listar los que ganaraon\n4 - Listar los que perdieron\n5 - Listar los que tienen plan\n6 - Salir")
    switch(opcion){
        case "1":
            registraEstudiante()
        break;    
        case "6":
            repetir = false
            break;
    }
}