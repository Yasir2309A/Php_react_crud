<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

require_once "config.php";

// URL se id le raha hai
$id = $_GET['id'];

// id ke base pe data fetch
$sql = "SELECT * FROM employees WHERE id='$id'";

$result = mysqli_query($conn, $sql);

// agar record mil gaya
if(mysqli_num_rows($result) > 0){

    $user = mysqli_fetch_assoc($result);

    echo json_encode($user);

}
else{

    echo json_encode([
        "message"=>"User Not Found",
        "status"=>false
    ]);

}

?>