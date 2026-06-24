<?php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET");
header("Access-Control-Allow-Headers: Access-Control-Allow-Headers, Content-Type, Access-Control-Allow-Methods, Authorization");

require_once "config.php";
 
$sql = "SELECT * FROM employees";
$result = mysqli_query($conn, $sql);
if(mysqli_num_rows($result) >0){
    $users = mysqli_fetch_all($result, MYSQLI_ASSOC);
    echo json_encode($users);
}
else{
    echo json_encode(["message" => "No users found", "status" => false]);
}
?>