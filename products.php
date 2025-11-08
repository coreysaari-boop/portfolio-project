<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

echo "<h3>Form reached products.php</h3>";
echo "<pre>";
print_r($_POST);
echo "</pre>";

//Connect to database
$conn = new mysqli("127.0.0.1", "root", "6Mp07441", "project_1", 3308);
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

//Sanitize input
function sanitize($data) {    //sanitize is the name of the function
  return trim($data);
}

//Define fields to validate (excludes order date)
$fields = ['product_name', 'quantity', 'price', 'subtotal', 'total', 'order_date', 'payment_method'];
$input = [];

forEach ($fields as $field) {
  if (!isset($_POST[$field]) || trim($_POST[$field]) === '') {
    die("Missing field: $field");
  }
  $input[$field] = sanitize($_POST[$field]);
}
//Handle optional state field
$input['state'] = isset($_POST['state_hidden']) && trim($_POST['state_hidden']) !== ''
? sanitize($_POST['state_hidden']) 
: 'N/A';

//Handle order_date separately
$rawDate = $_POST['order_date'] ?? '';
if (trim($rawDate) === '') {
  die("Missing field: order_date");
}
$input['order_date'] = date('Y-m-d H:i:s', strtotime($rawDate));

//Prepare and execute
$stmt = $conn->prepare("INSERT INTO product_orders (product_name, quantity, price, subtotal, total, order_date, payment_method) VALUES (?,?,?,?,?,?,?)");
$stmt->bind_param("sssssss", $input['product_name'], $input['quantity'], $input['price'], $input['subtotal'], $input['total'], $input['order_date'], $input['payment_method']);

if ($stmt->execute()) {
  echo "<h2>Record inserted successfully!</h2>";
} else {
  echo "<h2>Error: " . $stmt->error . "</h2>";
}

$stmt->close(); //End SQL statement
$conn->close(); //Close DB Connection
?>

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="stylesheet" type="text/css" href="product-database-additions.css">
  <title>Product Addition Confirmation</title>
</head>
<body>
  <div class="back-button-container">
    <a href="javascript:window.history.back();" class="button">Go Back</a>
  </div>
  <p>
  This page serves as evidence that a product 
  record was created in the relevant database. Specific
  field data can be seen here.
  </p>
</body>
</html>