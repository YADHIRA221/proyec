// Pedir cantidad de empleados
let empleados = parseInt(prompt("Ingrese la cantidad de empleados"));

// Recorrer empleados
for (let i = 1; i <= empleados; i++) {

    // Pedir datos
    let asistencia = parseInt(prompt("Asistencias del empleado " + i));
    let tardanzas = parseInt(prompt("Tardanzas del empleado " + i));
    let faltas = parseInt(prompt("Faltas del empleado " + i));

    // Calcular total
    let total = asistencia + tardanzas + faltas;

    document.write("<h2>Empleado " + i + "</h2>");

    // Verificar si suma 30
    if (total == 30) {

        let porcentaje = (asistencia * 100) / 30;

        document.write("Asistencias: " + asistencia + "<br>");
        document.write("Tardanzas: " + tardanzas + "<br>");
        document.write("Faltas: " + faltas + "<br>");
        document.write("Porcentaje: " + porcentaje + "%<br>");

        // Mensaje simple
        if (porcentaje >= 70) {
            document.write("Buen nivel de asistencia<br>");
        } else {
            document.write("Bajo nivel de asistencia<br>");
        }

    } else {

        document.write("Error: la suma debe ser 30 días<br>");

    }

    document.write("<hr>");
} 