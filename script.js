const API_URL = "http://localhost:8080/employee";
let nextId = 3;

function loadEmployees() {
  const tbody = document.getElementById("employeeTableBody");
  tbody.innerHTML = `
    <tr>
      <td colspan="5" class="text-center p-4">Loading...</td>
    </tr>
  `;

  axios.get(API_URL + "/nativelist")
    .then(response => {
      const employees = response.data || [];
      if (!Array.isArray(employees) || employees.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="5" class="text-center p-4">No employees found.</td>
          </tr>
        `;
        return;
      }

      tbody.innerHTML = "";
      employees.forEach(emp => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${emp.id}</td>
          <td>${emp.name}</td>
          <td>${emp.departmentName}</td>
          <td>${emp.managerName}</td>
          <td>${emp.salary}</td>
          
          <td>
          <a class="btn btn-sm btn-info me-2" href="view.html?id=${emp.id}">View</a>
            <button class="btn btn-sm btn-warning me-2" onclick="editEmployee(${emp.id})">Edit</button>
            <button class="btn btn-sm btn-danger" onclick="deleteEmployee(${emp.id})">Delete</button>
          </td>
        `;
        tbody.appendChild(row);
      });
    })
    .catch(error => {
      console.error("Error fetching employees:", error);
      tbody.innerHTML = `
        <tr>
          <td colspan="5" class="text-center p-4 text-danger">
            Failed to load employees. Check backend is running at <code>${API_URL}</code>.
          </td>
        </tr>
      `;
    });
}

document.addEventListener("DOMContentLoaded", loadEmployees);

function addEmployee(employee) {
  axios.post(API_URL + "/add", employee)
    .then(() => {
      alert("Employee added successfully!");
      resetForm();
      loadEmployees();
    })
    .catch(error => console.error("Error adding employee:", error));
}

function updateEmployee(employee) {
  axios.put(API_URL + "/update", employee)
    .then(() => {
      alert("Employee updated successfully!");
      resetForm();
      loadEmployees();
    })
    .catch(error => console.error("Error updating employee:", error));
}

function editEmployee(id) {
  axios.get(API_URL + "/listing")
    .then(response => {
      const emp = (response.data || []).find(e => Number(e.id) === Number(id));
      if (emp) {
        document.getElementById("empId").value = emp.id;
        document.getElementById("name").value = emp.name;
        document.getElementById("dept").value = emp.dept;
        document.getElementById("manager").value = emp.manager;
        document.getElementById("sal").value = emp.salary;
      }
    })
    .catch(error => console.error("Error loading employee for edit:", error));
}

function deleteEmployee(id) {
  if (!confirm("Are you sure you want to delete this employee?")) return;

  axios.delete(`${API_URL}/delete`, {
    data: { id: id }  
  })
    .then(() => {
      alert("Employee deleted successfully!");
      loadEmployees();
    })
    .catch(error => {
      console.error("Error deleting employee:", error);
      alert("Failed to delete employee. See console for details.");
    });
}

function getAllManagers()
{
  axios.get(`${API_URL}/managers`)
    .then(response => {
      
      output = ``;
      for(let i=0; i<response.data.length; i++)
      {
        output+=`<option value="${response.data[i].id}">${response.data[i].name}</option>`
      }
      document.getElementById('managers').innerHTML = output;  
      
      console.table(response.data)
     
    })
    
    
}
getAllManagers();


function getAllDepartments()
{
  axios.get(`${API_URL}/department`)
    .then(response => {
      
      output = ``;
      for(let i=0; i<response.data.length; i++)
      {
        output+=`<option value="${response.data[i].id}">${response.data[i].name}</option>`
      }
      document.getElementById('department').innerHTML = output;  
      
      console.table(response.data)
     
    })
    
    
}
getAllDepartments();


document.getElementById("employeeForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const hiddenId = document.getElementById("empId").value;
  let id = hiddenId ? parseInt(hiddenId) : nextId++;

  const employee = {
    // id: id,
    id: hiddenId ? parseInt(hiddenId) : null,
    name: document.getElementById("name").value,
    department_id: document.getElementById("department").value,
    salary: parseFloat(document.getElementById("sal").value),
    manager_id: document.getElementById("managers").value,
   
  };

  // console.log(employee);
  // return false;

  if (hiddenId) {
    updateEmployee(employee);
  } else {
    addEmployee(employee);
  }
});

function resetForm() {
  document.getElementById("employeeForm").reset();
  document.getElementById("empId").value = "";
}

function searchEmployees() {
  const keyword = document.getElementById("searchInput").value.trim();
  if (!keyword) {
    loadEmployees();
    return;
  }

  const tbody = document.getElementById("employeeTableBody");
  tbody.innerHTML = `
    <tr>
      <td colspan="5" class="text-center p-4">Searching...</td>
    </tr>
  `;

  axios.get(`${API_URL}/search`, { params: { keyword } })
    .then(response => {
      const employees = response.data || [];
      if (!Array.isArray(employees) || employees.length === 0) {
        tbody.innerHTML = `
          <tr>
            <td colspan="5" class="text-center p-4">No employees found.</td>
          </tr>
        `;
        return;
      }

      tbody.innerHTML = "";
      employees.forEach(emp => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${emp.id}</td>
          <td>${emp.name}</td>
          <td>${emp.dept}</td>
          <td>${emp.salary}</td>
          <td>
            <a href="view.html?id=${emp.id}" class="btn btn-sm btn-info me-2">View</a>
            <button class="btn btn-sm btn-warning me-2" onclick="editEmployee(${emp.id})">Edit</button>
            <button class="btn btn-sm btn-danger" onclick="deleteEmployee(${emp.id})">Delete</button>
          </td>
        `;
        tbody.appendChild(row);
      });
    })
    .catch(error => {
      console.error("Error searching employees:", error);
      tbody.innerHTML = `
        <tr>
          <td colspan="5" class="text-center p-4 text-danger">
            Failed to search employees. See console for details.
          </td>
        </tr>
      `;
    });
}

