// Shine Car Wash - JavaScript file

// 1. show today's date in the footer
function showDate() {
  var today = new Date();
  document.getElementById("date").innerHTML = today.getDate() + "/" + (today.getMonth() + 1) + "/" + today.getFullYear();
}

// 2. calculate the price of the wash
function calculatePrice() {
  var service = document.getElementById("service").value;
  var size = document.getElementById("size").value;
  var price = 0;

  if (service == "Exterior wash") {
    if (size == "Sedan") {
      price = 30;
    } else {
      price = 40;
    }
  } else if (service == "Full wash") {
    if (size == "Sedan") {
      price = 55;
    } else {
      price = 70;
    }
  } else if (service == "Polish and wax") {
    if (size == "Sedan") {
      price = 150;
    } else {
      price = 190;
    }
  }

  if (document.getElementById("mobile").checked == true) {
    price = price + 25;
  }

  document.getElementById("total").innerHTML = price + " SAR";
  return price;
}

// 3. show the address box only for mobile wash
function showAddress() {
  if (document.getElementById("mobile").checked == true) {
    document.getElementById("addressBox").style.display = "block";
  } else {
    document.getElementById("addressBox").style.display = "none";
  }
}

// 4. check the form and show the booking details
function bookWash() {
  var name = document.getElementById("name").value;
  var phone = document.getElementById("phone").value;
  var day = document.getElementById("day").value;
  var time = document.getElementById("time").value;
  var service = document.getElementById("service").value;
  var size = document.getElementById("size").value;
  var address = document.getElementById("address").value;

  if (name == "" || phone == "" || day == "" || service == "") {
    alert("Please fill in your name, phone, date and service.");
    return;
  }

  if (phone.length != 10) {
    alert("The phone number must be 10 digits.");
    return;
  }

  if (document.getElementById("mobile").checked == true && address == "") {
    alert("Please write your address for the mobile wash.");
    return;
  }

  var place = "At the shop";
  if (document.getElementById("mobile").checked == true) {
    place = "Mobile wash at " + address;
  }

  var price = calculatePrice();
  var number = Math.floor(Math.random() * 9000) + 1000;

  document.getElementById("result").innerHTML =
    "<h3>Booking confirmed! Booking number: " + number + "</h3>" +
    "<p>Name: " + name + "</p>" +
    "<p>Phone: " + phone + "</p>" +
    "<p>Date: " + day + " at " + time + "</p>" +
    "<p>Service: " + service + " (" + size + ")</p>" +
    "<p>Place: " + place + "</p>" +
    "<p>Total: " + price + " SAR</p>";
  document.getElementById("result").style.display = "block";
}

// 5. show or hide the answer of a question
function showAnswer(id) {
  if (document.getElementById(id).style.display == "block") {
    document.getElementById(id).style.display = "none";
  } else {
    document.getElementById(id).style.display = "block";
  }
}

// 6. how much the customer saves with the Shine 4 package
function calculateSavings() {
  var washes = document.getElementById("washes").value;
  var normalPrice = washes * 55;
  var packagePrice = 179;

  if (washes > 4) {
    packagePrice = 179 + (washes - 4) * 55;
  }

  var saving = normalPrice - packagePrice;

  if (saving > 0) {
    document.getElementById("savings").innerHTML = "Without the package you pay " + normalPrice + " SAR. With Shine 4 you pay " + packagePrice + " SAR and save " + saving + " SAR.";
  } else {
    document.getElementById("savings").innerHTML = "Without the package you pay " + normalPrice + " SAR. The package is not cheaper for you.";
  }
}

// 7. contact form message
function sendMessage() {
  var name = document.getElementById("contactName").value;
  var message = document.getElementById("message").value;

  if (name == "" || message == "") {
    alert("Please write your name and your message.");
  } else {
    alert("Thank you " + name + ", we received your message.");
  }
}
