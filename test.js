
 let menuIcon = document.querySelector('#menu-icon');
    let navMenu = document.querySelector('.navbar');


    menuIcon.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    window.addEventListener('scroll', function() {
        navMenu.classList.remove('active');
    });

    
    // Show data when page loads
window.onload = displayData;

// Handle form submission
document.getElementById("crud-form").addEventListener("submit", function(e){
    e.preventDefault(); // stop page refresh

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let message = document.getElementById("sendMessage").value;
    let subject = document.getElementById("subject").value;

    // Validation
    if(name === ""){
        alert("Please enter your name.");
        return;
    }
    if(email === ""){
        alert("Please enter your email.");
        return;
    }

    // Step 1: Get existing data from localStorage
    let data = JSON.parse(localStorage.getItem("formData")) || [];

    // Step 2: Add new entry
    data.push({name, email, mobile, message,subject});

    // Step 3: Save back to localStorage
    localStorage.setItem("formData", JSON.stringify(data));

    // Step 4: Reset form
    document.getElementById("crud-form").reset();

    // Step 5: Refresh display
    displayData();
});

// Display saved data in table
function displayData(){
    let data = JSON.parse(localStorage.getItem("formData")) || [];
    let table = document.getElementById("outputtable");

    // Clear old rows and add header
    table.innerHTML = `
        <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile</th>
            <th>Subject</th>
            <th>Message</th>
             <th>Action</th>
        </tr>
    `;

    data.forEach((item, index) => {
        let newRow = table.insertRow();
        newRow.insertCell(0).innerHTML = item.name;
        newRow.insertCell(1).innerHTML = item.email;
        newRow.insertCell(2).innerHTML = item.mobile;
        newRow.insertCell(3).innerHTML =  item.subject ;
        newRow.insertCell(4).innerHTML = item.message;
        newRow.insertCell(5).innerHTML =
          `<button onclick="editData(${index})">Edit</button>
           <button onclick="deleteData(${index})">Delete</button>`;
    });
}

// Delete entry
function deleteData(index){
    let data = JSON.parse(localStorage.getItem("formData")) || [];
    data.splice(index, 1); // remove item
    localStorage.setItem("formData", JSON.stringify(data));
    displayData();
}

// Edit entry
function editData(index){
    let data = JSON.parse(localStorage.getItem("formData")) || [];
    let item = data[index];

    // Fill form with existing values
    document.getElementById("name").value = item.name;
    document.getElementById("email").value = item.email;
    document.getElementById("mobile").value = item.mobile;
    document.getElementById("sendMessage").value =  item.subject;
    document.getElementById("subject").value= item.message;
    // Remove old entry so new one can replace it
    data.splice(index, 1);
    localStorage.setItem("formData", JSON.stringify(data));
    displayData();
}
