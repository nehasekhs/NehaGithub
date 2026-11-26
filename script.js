const employeeForm = document.getElementById("employeeForm");
const employeeTable = document.querySelector("#employeeTable tbody");

employeeForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const empId = document.getElementById("empId").value;
    const empName = document.getElementById("empName").value;
    const department = document.getElementById("department").value;
    const email = document.getElementById("email").value;

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${empId}</td>
        <td>${empName}</td>
        <td>${department}</td>
        <td>${email}</td>
        <td>
            <button class="delete-btn">Delete</button>
        </td>
    `;

    employeeTable.appendChild(row);

    row.querySelector(".delete-btn").addEventListener("click", function() {
        row.remove();
    });

    employeeForm.reset();
});