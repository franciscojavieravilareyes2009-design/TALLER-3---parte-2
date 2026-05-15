<?php
// Validamos que los datos hayan llegado por el método POST
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    
    // Capturamos el puntaje y lo aseguramos convirtiéndolo a entero
    $puntaje = isset($_POST['puntaje']) ? (int)$_POST['puntaje'] : 0;

    // Usamos 'match', una estructura moderna de PHP para evaluar el rango
    $resultado = match ($puntaje) {
        1 => " Rango: Recluta",
        2 => " Rango: Experto",
        3 => "Rango: Leyenda",
        default => " Entrada inválida. Usa números del 1 al 3."
    };

    // Devolvemos el resultado al JavaScript
    echo $resultado;
} else {
    echo "Acceso denegado.";
}
?>