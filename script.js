let students = [];

document.getElementById("studentForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let id = document.getElementById("studentId").value;
    let gender = document.getElementById("gender").value;
    let age = document.getElementById("age").value;
    let form = document.getElementById("form").value;


    if(students.some(student => student.id === id)){
        alert("Student ID already exists!");
        return;
    }

    const student = {
        id: id,
        name: name,
        age: age,
        gender: gender,
        form: parseInt(form),
        performance: []
    };

    students.push(student);
    displayStudents();
    document.getElementById("studentForm").reset();
});

function displayStudents(){
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((student, index) => {

        let avg = calculateAverage(student);

        table.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>Form ${student.form}</td>
                <td>${avg}</td>
                <td>
                    <button onclick="addPerformance(${index})">Add Marks</button>
                    <button onclick="promoteStudent(${index})">Promote</button>
                    <button onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
}

function deleteStudent(index){
    students.splice(index,1);
    displayStudents();
}

function addPerformance(index){
    let math = parseInt(prompt("Math Marks:"));
    let english = parseInt(prompt("English Marks:"));
    let science = parseInt(prompt("Science Marks:"));
    let social = parseInt(prompt("Social Studies Marks:"));

    const performance = {
        form: students[index].form,
        subjects:{
            math: math,
            english: english,
            science: science,
            social: social
        }
    };

    students[index].performance.push(performance);
    displayStudents();
}

function calculateAverage(student){
    if(student.performance.length === 0){
        return "N/A";
    }

    let latest = student.performance[student.performance.length -1];
    let total = latest.subjects.math + 
                latest.subjects.english + 
                latest.subjects.science + 
                latest.subjects.social;

    return (total/4).toFixed(2);
}

function promoteStudent(index){
    if(students[index].form < 4){
        students[index].form++;
        alert("Student Promoted!");
    }else{
        alert("Student already completed Form 4");
    }
    displayStudents();
}

// Search Function
document.getElementById("search").addEventListener("keyup", function(){
    let value = this.value.toLowerCase();

    let filtered = students.filter(student =>
        student.name.toLowerCase().includes(value) ||
        student.id.toLowerCase().includes(value)
    );

    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    filtered.forEach((student, index)=>{
        table.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>Form ${student.form}</td>
                <td>${calculateAverage(student)}</td>
                <td>
                    <button onclick="deleteStudent(${index})">Delete</button>
                </td>
            </tr>
        `;
    });
});