    let updateId = prompt("Enter student ID to update:");
    let foundStudent = null;

    for (let i = 0; i < students.length; i++) {
        if (students[i].id === updateId) {
            foundStudent = students[i];
            break;
        }
    }

    if (foundStudent === null) {
        alert("Student not found!");
    } else {
        foundStudent.name = prompt("Enter new name:");
        foundStudent.gpa = Number(prompt("Enter new GPA:"));
        alert("Student updated successfully!");
    }
    
    
