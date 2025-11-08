<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

echo "<h3>Form reached customer.php</h3>";
echo "<pre>";
print_r($_POST);
echo "</pre>";

// Connect to database
$conn = new mysqli("127.0.0.1", "root", "6Mp07441", "project_1", 3308);
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

// Sanitize input
function sanitize($data) {
  return trim($data);
}

$fields = ['first_name', 'last_name', 'country', 'address', 'city', 'zip_code', 'phone', 'phone_type'];
$input = [];

foreach ($fields as $field) {
  if (!isset($_POST[$field]) || trim($_POST[$field]) === '') {
    die("Missing field: $field");
  }
  $input[$field] = sanitize($_POST[$field]);
}
//Handle optional state field
if (isset($_POST['state']) && trim($_POST['state']) !== '') {
  $input['state'] = sanitize($_POST['state']);
} elseif (isset($_POST['state_hidden']) && trim($_POST['state_hidden']) !== '') {
  $input['state'] = sanitize($_POST['state_hidden']);
} else {
  $input['state'] = "N/A";
}

// Prepare and execute
$stmt = $conn->prepare("INSERT INTO customers (first_name, last_name, country, address, city, state, zip_code, phone, phone_type) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param("sssssssss", $input['first_name'], $input['last_name'], $input['country'], $input['address'], $input['city'], $input['state'], $input['zip_code'], $input['phone'], $input['phone_type']);

if ($stmt->execute()) {
  echo "<h2>Record inserted successfully!</h2>";
} else {
  echo "<h2>Error: " . $stmt->error . "</h2>";
}

$stmt->close();
$conn->close();
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" type="text/css" href="customer-database-additions.css">
  <title>Customer Addition Confirmation</title> 
</head>
<body>
  <div class="back-button-container">
    <a href="javascript:window.history.back();" class="button">Go Back</a>
  </div>
  <p>
  This page serves as evidence that a customer 
  record was created in the relevant database. Specific
  field data can be seen here.
  </p>
</body>
</html>