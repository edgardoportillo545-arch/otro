<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $nombre = $_POST['nombre'] ?? '';
    $correo = $_POST['correo'] ?? '';
    $hospital = $_POST['hospital'] ?? '';
    $fecha = $_POST['fecha'] ?? '';
    $hora = $_POST['hora'] ?? '';
    $especialidad = $_POST['especialidad'] ?? '';

    if ($nombre && $correo && $hospital && $fecha && $hora && $especialidad) {
        // Conexión a la base de datos
        $conn = new mysqli('localhost', 'root', '', 'citasdb');
        if ($conn->connect_error) {
            echo "Error de conexión a la base de datos";
            exit;
        }

        // Prepara y ejecuta la consulta
        $stmt = $conn->prepare("INSERT INTO citas (nombre, correo, hospital, fecha, hora, especialidad) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->bind_param("ssssss", $nombre, $correo, $hospital, $fecha, $hora, $especialidad);

        if ($stmt->execute()) {
            echo "ok";
        } else {
            echo "Error al guardar la cita";
        }

        $stmt->close();
        $conn->close();
    } else {
        echo "Faltan datos";
    }
} else {
    echo "Método no permitido";
}
?>