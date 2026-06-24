<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");

require_once "config.php";

// Form Data
$id     = trim($_POST['eid'] ?? '');
$name   = trim($_POST['ename'] ?? '');
$email  = trim($_POST['eemail'] ?? '');
$salary = trim($_POST['esalary'] ?? '');

// =====================
// VALIDATION
// =====================

if (empty($id)) {
    echo json_encode([
        "status" => false,
        "message" => "Id is required"
    ]);
    exit;
}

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
        "message" => "Invalid Email"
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

// =====================
// OLD IMAGE FETCH
// =====================

$get = mysqli_query($conn, "SELECT profile FROM employees WHERE id='$id'");
$row = mysqli_fetch_assoc($get);

$profile = $row['profile'];

// =====================
// NEW IMAGE UPLOAD
// =====================

if (isset($_FILES['profile']) && $_FILES['profile']['error'] == 0) {

    $allowed = ['jpg', 'jpeg', 'png', 'gif'];

    $fileName = $_FILES['profile']['name'];
    $tmpName  = $_FILES['profile']['tmp_name'];

    $ext = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));

    if (!in_array($ext, $allowed)) {

        echo json_encode([
            "status" => false,
            "message" => "Only JPG, JPEG, PNG, GIF allowed"
        ]);
        exit;
    }

    $newFileName = time() . "_" . rand(1000,9999) . "." . $ext;

    $uploadPath = "uploads/" . $newFileName;

    if (move_uploaded_file($tmpName, $uploadPath)) {

        // old image delete
        if (!empty($profile) && file_exists("uploads/" . $profile)) {
            unlink("uploads/" . $profile);
        }

        $profile = $newFileName;
    }
}

// =====================
// UPDATE QUERY
// =====================

$sql = "UPDATE employees SET
        name='$name',
        email='$email',
        salary='$salary',
        profile='$profile'
        WHERE id='$id'";

$res = mysqli_query($conn, $sql);

// =====================
// RESPONSE
// =====================

if ($res) {

    echo json_encode([
        "status" => true,
        "message" => "Employee Updated Successfully"
    ]);

} else {

    echo json_encode([
        "status" => false,
        "message" => "Update Failed"
    ]);
}

?>