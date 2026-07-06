const container =
document.getElementById("subjectContainer");

/* ADD SUBJECT */

document
.getElementById("addSubject")
.addEventListener("click", addSubject);

function addSubject(){

    const row =
    document.createElement("div");

    row.innerHTML = `
        <input type="text"
               placeholder="Subject Name">

        <input type="number"
               placeholder="Credits">

        <select>
            <option value="10">O</option>
            <option value="9">A+</option>
            <option value="8">A</option>
            <option value="7">B+</option>
            <option value="6">B</option>
            <option value="5">C</option>
        </select>
    `;

    container.appendChild(row);
}

/* GPA CALCULATOR */

document
.getElementById("calculateGPA")
.addEventListener("click", calculateGPA);

function calculateGPA(){

    const rows =
    container.querySelectorAll("div");

    let totalCredits = 0;
    let totalPoints = 0;

    rows.forEach(row => {

        const inputs =
        row.querySelectorAll("input");

        const credits =
        Number(inputs[1].value);

        const grade =
        Number(
            row.querySelector("select").value
        );

        totalCredits += credits;
        totalPoints += credits * grade;
    });

    const gpa =
    totalPoints / totalCredits;

    document
    .getElementById("gpaResult")
    .innerText =
    `GPA: ${gpa.toFixed(2)}`;
}

/* CGPA CALCULATOR */

let semesters = [];

document
.getElementById("addSemester")
.addEventListener("click", () => {

    const gpa =
    Number(
        document
        .getElementById("semesterGPA")
        .value
    );

    semesters.push(gpa);

    document
    .getElementById("semesterGPA")
    .value = "";
});

document
.getElementById("calculateCGPA")
.addEventListener("click", () => {

    let total = 0;

    semesters.forEach(gpa => {
        total += gpa;
    });

    const cgpa =
    total / semesters.length;

    document
    .getElementById("cgpaResult")
    .innerText =
    `CGPA: ${cgpa.toFixed(2)}`;
});

/* WHAT IF PREDICTOR */

document
.getElementById("predict")
.addEventListener("click", () => {

    const currentCGPA =
    Number(
        document
        .getElementById("currentCGPA")
        .value
    );

    const completedSems =
    Number(
        document
        .getElementById("completedSems")
        .value
    );

    const futureSems =
    Number(
        document
        .getElementById("futureSems")
        .value
    );

    const futureGPA =
    Number(
        document
        .getElementById("futureGPA")
        .value
    );

    const currentPoints =
    currentCGPA * completedSems;

    const futurePoints =
    futureGPA * futureSems;

    const finalCGPA =
    (currentPoints + futurePoints)
    /
    (completedSems + futureSems);

    document
    .getElementById("prediction")
    .innerText =
    `Predicted Final CGPA: ${finalCGPA.toFixed(2)}`;
});