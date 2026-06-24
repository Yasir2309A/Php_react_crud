<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: DELETE");
header("Access-Control-Allow-Headers: Content-Type");

require_once "config.php";

// JSON data
$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"];


$sql = "DELETE FROM employees WHERE id = $id";

$res = mysqli_query($conn, $sql);

if ($res) {

    echo json_encode([
        "status" => true,
        "message" => "Employee deleted successfully"
    ]);

} else {

    echo json_encode([
        "status" => false,
        "message" => "Delete failed"
    ]);
}

?>