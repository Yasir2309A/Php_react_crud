<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");

require_once "config.php";

// Form Data
$name   = trim($_POST['ename'] ?? '');
$email  = trim($_POST['eemail'] ?? '');
$salary = trim($_POST['esalary'] ?? '');

// ======================
// VALIDATION
// ======================

if (empty($name)) {
    echo json_encode([
        "status" => false,
        "message" => "Name is required"
    ]);
    exit;
}

if (empty($email)) {
    echo json_encode([
        "status" => false,
        "message" => "Email is required"
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        "status" => false,
        "message" => "Invalid email format"
    ]);
    exit;
}

if (empty($salary)) {
    echo json_encode([
        "status" => false,
        "message" => "Salary is required"
    ]);
    exit;
}

if (!is_numeric($salary)) {
    echo json_encode([
        "status" => false,
        "message" => "Salary must be number"
    ]);
    exit;
}

// ======================
// IMAGE VALIDATION
// ======================

if (!isset($_FILES['profile'])) {
    echo json_encode([
        "status" => false,
        "message" => "Profile image is required"
    ]);
    exit;
}

$allowed = ['jpg', 'jpeg', 'png', 'gif'];

$fileName = $_FILES['profile']['name'];
$tmpName  = $_FILES['profile']['tmp_name'];

$ext = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));

if (!in_array($ext, $allowed)) {
    echo json_encode([
        "status" => false,
        "message" => "Only JPG, JPEG, PNG and GIF files allowed"
    ]);
    exit;
}

// ======================
// IMAGE UPLOAD
// ======================

$newFileName = time() . "_" . rand(1000,9999) . "." . $ext;

$uploadPath = "uploads/" . $newFileName;

if (!move_uploaded_file($tmpName, $uploadPath)) {
    echo json_encode([
        "status" => false,
        "message" => "Image upload failed"
    ]);
    exit;
}

// ======================
// INSERT QUERY
// ======================

$sql = "INSERT INTO employees(name,email,salary,profile)
        VALUES('$name','$email','$salary','$newFileName')";

$res = mysqli_query($conn, $sql);

if ($res) {

    echo json_encode([
        "status" => true,
        "message" => "Employee inserted successfully",
        "image" => $newFileName
    ]);

} else {

    echo json_encode([
        "status" => false,
        "message" => "Insert failed"
    ]);
}

?>