const formValidation = document.getElementById("studentForm");
formValidation.addEventListener("submit", getInput);

function getInput(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value.trim();
    let classes = document.getElementById("className").value.trim();
    let imageURL = document.getElementById("image").value.trim();
    let sub1 = document.getElementById("score1").value.trim();
    let sub2 = document.getElementById("score2").value.trim();
    let sub3 = document.getElementById("score3").value.trim();

    if (imageURL === "") {
        imageURL = "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Default_pfp.svg/250px-Default_pfp.svg.png";
    }

    if (name === "" || age === "" || classes === "" || imageURL === "" || sub1 === "" || sub2 === "" || sub3 === "") {
        document.getElementById("message").textContent = "Please fill all input fields";
        return;
    }

    sub1 = Number(sub1);
    sub2 = Number(sub2);
    sub3 = Number(sub3);
    classes = classes.toLowerCase();

    if (!["ss1", "ss2", "ss3"].includes(classes)) {
        document.getElementById("message").textContent = "Class can only be ss1, ss2, or ss3";
        return;
    }

    if (sub1 > 100 || sub1 < 0 || sub2 > 100 || sub2 < 0 || sub3 > 100 || sub3 < 0) {
        document.getElementById("message").textContent = "Score must be between 0 and 100";
        return;
    }

    function average(a, b, c) {
        return (a + b + c) / 3;
    }

    function performance(avg) {
        if (avg >= 75) return "Excellent";
        else if (avg >= 50) return "Good";
        else return "Needs Help";
    }

    name = name.charAt(0).toUpperCase() + name.slice(1);

    const avg = average(sub1, sub2, sub3).toFixed(2);
    const perf = performance(avg);

    const infoData = {
        id: Date.now(), 
        name: name,
        class: classes,
        average: avg,
        img: imageURL,
        performance: perf
    };

    const accounts = JSON.parse(localStorage.getItem("studentInfo") || "[]");
    accounts.push(infoData);
    localStorage.setItem("studentInfo", JSON.stringify(accounts));

    addStudentToTable(infoData);
    event.target.reset();
}


function addStudentToTable(student) {
    const body = document.querySelector("tbody");
    const row = document.createElement("tr");

    row.innerHTML = `
    <td><img src="${student.img}" alt="profile" class="imgProfile"></td>
    <td>${student.name}</td>
    <td>${student.class.toUpperCase()}</td>
    <td>${student.average}</td>
    <td class="performance-cell">${student.performance}</td>
    <td>
        Delete <i class="fa-solid fa-trash" style="cursor: pointer;"></i>
    </td>
`;
const performanceCell = row.querySelector(".performance-cell");

if (student.performance === "Excellent") {
    performanceCell.style.backgroundColor = "green";
    performanceCell.style.color = "white";
} else if (student.performance === "Good") {
    performanceCell.style.backgroundColor = "gold";
    performanceCell.style.color = "black";
} else {
    performanceCell.style.backgroundColor = "red";
    performanceCell.style.color = "white";
}

    
    const deleteBtn = row.querySelector(".fa-trash");
    deleteBtn.addEventListener("click", () => {
        row.remove();
        const allStudents = JSON.parse(localStorage.getItem("studentInfo") || "[]");
        const updated = allStudents.filter(s => s.id !== student.id);
        localStorage.setItem("studentInfo", JSON.stringify(updated));
    });

    body.appendChild(row);
}


function loadStudents() {
    const students = JSON.parse(localStorage.getItem("studentInfo") || "[]");
    students.forEach(student => {
        addStudentToTable(student);
    });
}

window.addEventListener("DOMContentLoaded", loadStudents);

const clear = document.getElementById("clearForm")
clear.addEventListener("click", ()=> formValidation.reset())



document.getElementById("search").addEventListener("input", function () {
    const searchTerm = this.value.toLowerCase(); 
    const rows = document.querySelectorAll("tbody tr"); 

    rows.forEach(row => {
        const nameCell = row.children[1]; 
        const name = nameCell.textContent.toLowerCase();

        if (name.includes(searchTerm)) {
            row.style.display = ""; 
        } else {
            row.style.display = "none"; 
        }
    });
});
