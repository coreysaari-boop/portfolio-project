<?php
ini_set('display_errors', 1);
error_reporting(E_ALL);

//Connect to database
$conn = new mysqli("127.0.0.1", "root", "6Mp07441", "project_1", 3308);
if ($conn->connect_error) {
  die("Connection failed: " . $conn->connect_error);
}

//Read raw JSON input
$rawData = file_get_contents("php://input");
$orders = json_decode($rawData, true);

if (!is_array($orders)) {
  die("Invalid input format.");
}

//Prepare SQL statement
$stmt = $conn->prepare("INSERT INTO product_orders (product_name, quantity, price, subtotal, total, payment_method, order_date) VALUES (?,?,?,?,?,?,?)");
$stmt->bind_param("sssssss", $product_name, $quantity, $price, $subtotal, $total, $payment_method, $order_date);

//Loop through each order
forEach ($orders as $order) {
  //Basic validation
  if (
    !isset($order['product_name']) ||
	!isset($order['quantity']) ||
	!isset($order['price']) ||
	!isset($order['subtotal']) ||
	!isset($order['total']) ||
	!isset($order['payment_method']) ||
	!isset($order['order_date'])
  ) {
    continue; //Skip incomplete entries
  }

  //Assign values  
  $product_name = trim($order['product_name']);
  $quantity = (int)$order['quantity'];
  $price = (int)$order['price'];
  $subtotal = (int)$order['subtotal'];
  $total = (int)$order['total'];
  $order_date = date('Y-m-d', strtotime($order['order_date']));
  $payment_method = trim($order['payment_method']);
  
  //Execute insert 
  $stmt->execute();
}

$stmt->close();
$conn->close();

echo "Orders inserted successfully.";
?>