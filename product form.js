  
let productData = [];

document.addEventListener("DOMContentLoaded", function () {
  const countrySelect = document.getElementById("country");
  const stateSelect = document.getElementById("state");

//Fetch products from fake store API
  
  fetch("https://fakestoreapi.com/products")
    .then(res => res.json())
	.then(products => {
	  productData = products;
	  
	  const productSelect = document.getElementById("product");
	  products.forEach(product => {
	    const option = document.createElement("option");
		option.value = product.id;
		option.textContent = `${product.title} - $${product.price}`;
		productSelect.appendChild(option);
	  });
	  //Product event listeners
	  document.getElementById("product").addEventListener("change", updatePricing);
	  document.querySelector('input[name="quantity"]').addEventListener("input", updatePricing);
	})
	.catch(error => {
	  console.error("Error loading products:", error);
	});
	
  document.getElementById("product-info").addEventListener("submit", function () {
	const stateSelect = document.getElementById("state");
	const stateHidden = document.getElementById("state-hidden");
	
	//Use selected value or fallback
    if (stateSelect.disabled || !stateSelect.value) {
	  stateHidden.value = "N/A";
	} else {
	  stateHidden.value = stateSelect.value;
	}
	//Remove name from disabled dropdown to avoid duplicate submission
	if (stateSelect.disabled) {
	  stateSelect.removeAttribute("name");
	}
  });
});
  
  function updatePricing() {
    const productId = parseInt(document.getElementById("product").value);
	const quantity = parseInt(document.querySelector('input[name="quantity"]').value) || 1;
	const priceInput = document.querySelector('input[name="price"]');
	const subtotalInput = document.querySelector('input[name="subtotal"]');
	const totalInput = document.querySelector('input[name="total"]');
	const productNameHidden = document.getElementById("product-name-hidden");
	
	const selectedProduct = productData.find(p => p.id === productId);
	if (selectedProduct) {
	  const price = selectedProduct.price;
	  const subtotal = price * quantity;
	  const total = subtotal;
	  
	  priceInput.value = price.toFixed(2);
	  subtotalInput.value = subtotal.toFixed(2);
	  totalInput.value = total.toFixed(2);
	  productNameHidden.value = selectedProduct.title;
	}
  }
  
  async function generateSampleOrders(count = 68) {
    const paymentMethods = ["credit", "debit", "venmo", "paypal", "google pay"];
	const orders = [];
	
	try {
	  const response = await fetch("https://fakestoreapi.com/products");
	  const products = await response.json();
	  
	  for (let i = 0; i < count; i++) {
	    const product = products[Math.floor(Math.random() * products.length)];
		const quantity = Math.floor(Math.random() * 5) + 1;
		const paymentMethod = paymentMethods[Math.floor(Math.random() * paymentMethods.length)];
		const orderDate = randomDate(new Date(2010, 0, 1), new Date());
		
		orders.push({
		  product_name: product.title,
		  quantity,
		  price: product.price,
		  subtotal: (product.price * quantity).toFixed(2),
		  total: (product.price * quantity).toFixed(2),
		  payment_method: paymentMethod,
		  order_date: orderDate,
		});
	  }
	  
	  fetch("insert_orders.php", {
	    method: "POST",
		headers: {
		  "Content-Type": "application/json"
		},
		body: JSON.stringify(orders)
	  })
	  .then(res => res.text())
	  .then(response => {
	    console.log("Server response:", response);
	  })
	  .catch(error => {
	    console.error("Error sending orders:", error);
	  });
	} catch (error) {
	  console.error("Error generating orders:", error);
    }
  }
  
  document.getElementById("generateBtn").addEventListener("click", function () {
	event.preventDefault(); //Enables mass order generation to database by bypassing manual form field entry
	console.log("Generate button clicked");
    generateSampleOrders(68);
  });
  
  function randomDate(start, end) {
    const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
	return date.toISOString().split("T")[0];
  }
  
//Initialize on page load
loadCountries();
