let partesPC = ["Procesador", "Memoria RAM", "Placa de Video", "Disco SSD", "Fuente"];
console.log("Posición 3 del array partesPC:", partesPC[3]);
document.getElementById('resultados').innerHTML += "<p>1) Partes de la PC: " + partesPC + "</p>";

let mixto = ["Teclado", "Mouse", ["Monitor", "Gabinete"]];
console.log("Posición 2 del array mixto:", mixto[2]);
document.getElementById('resultados').innerHTML += "<p>2) Array mixto " + mixto + "</p>";

let programacion = {
    rol: "Desarrollador",
    frontend: "React.tjs,tailwindcss",
    backend: "springboot,java",
};

console.log("Lenguaje para backend:", programacion.backend);

document.getElementById('resultados').innerHTML += "<p>Objeto programación  Rol: " + programacion.rol + ", Frontend: " + programacion.frontend + ", Backend: " + programacion.backend + "</p>";

let AlumnoIvan = {
    nombre: "Ivan",
    LenguajesProg: ["HTML", "CSS", "JavaScript", "Java"]
};
document.getElementById('resultados').innerHTML += "<p>SÍ. Ejemplo: " + AlumnoIvan.nombre + " sabe: " + AlumnoIvan.LenguajesProg + "</p>";
console.log("Ejemplo de array dentro de objeto:", AlumnoIvan);