
// إنشاء مصفوفة تحتوي على بيانات الطلاب
let students = [
    { id: 1, name: "أحمد", age: 20, grade: 95 },
    { id: 2, name: "سارة", age: 19, grade: 85 },
    { id: 3, name: "محمد", age: 21, grade: 70 }
];
let nextId = 4;
// دالة تحديد التقدير حسب الدرجة
function getGrade(score) {
    switch (Math.floor(score / 10)) {
        case 10:
        case 9:
            return "ممتاز";

        case 8:
            return "جيد جداً";

        case 7:
            return "جيد";

        case 6:
            return "مقبول";

        default:
            return "ضعيف";
    }
}
// دالة عرض الطلاب داخل الجدول
function displayStudents(list) {

    let table = document.getElementById("studentsTable");

    table.innerHTML = "";

    for (let i = 0; i < list.length; i++) {

        let row = document.createElement("tr");

        let idCell = document.createElement("td");
        idCell.textContent = list[i].id;

        let nameCell = document.createElement("td");
        nameCell.textContent = list[i].name;

        let ageCell = document.createElement("td");
        ageCell.textContent = list[i].age;

        let gradeCell = document.createElement("td");
        gradeCell.textContent = list[i].grade;

        let levelCell = document.createElement("td");
        levelCell.textContent = getGrade(list[i].grade);

        let actionCell = document.createElement("td");

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "حذف";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = function () {
            deleteStudent(list[i].id);
        };

        actionCell.appendChild(deleteButton);

        row.appendChild(idCell);
        row.appendChild(nameCell);
        row.appendChild(ageCell);
        row.appendChild(gradeCell);
        row.appendChild(levelCell);
        row.appendChild(actionCell);

        table.appendChild(row);
    }

    updateStatistics();
}
// دالة إضافة طالب جديد
function addStudent() {

    let name = document.getElementById("studentName").value;
    let age = Number(document.getElementById("studentAge").value);
    let grade = Number(document.getElementById("studentGrade").value);

    if (name.trim() === "" || age <= 0 ||
        grade < 0 || grade > 100) {

        alert("يرجى إدخال بيانات صحيحة للطالب");
        return;
    }

    let newStudent = {
        id: nextId,
        name: name,
        age: age,
        grade: grade
    };
    students.push(newStudent);
    nextId++;
    alert("تمت إضافة الطالب بنجاح");
    document.getElementById("studentName").value = "";
    document.getElementById("studentAge").value = "";
    document.getElementById("studentGrade").value = "";
    displayStudents(students);
    console.log(students);
}
// دالة حذف طالب
function deleteStudent(studentId) {
    let answer = confirm("هل أنت متأكد من حذف هذا الطالب؟");
    if (answer === true) {
        let newStudents = [];
        for (let i = 0; i < students.length; i++) {

            if (students[i].id !== studentId) {
                newStudents.push(students[i]);
            }
        }
        students = newStudents;
        displayStudents(students);
        alert("تم حذف الطالب");
    }
}
// دالة البحث عن طالب
function searchStudents() {

    let searchName = document.getElementById("searchName").value;
    let results = [];
    for (let i = 0; i < students.length; i++) {
        if (students[i].name.toLowerCase().indexOf(searchName.toLowerCase()) !== -1) {
            results.push(students[i]);
        }
    }

    displayStudents(results);

    if (results.length === 0) {
        alert("لم يتم العثور على الطالب");
    }
}
// دالة حساب عدد الطلاب ومتوسط الدرجات
function updateStatistics() {
    let total = students.length;
    let sum = 0;

    for (let i = 0; i < students.length; i++) {
        sum += students[i].grade;
    }
    let average = 0;
    if (total > 0) {
        average = sum / total;
    }
    document.getElementById("totalStudents").textContent = total;
    document.getElementById("averageGrade").textContent = average.toFixed(2);
}
// دالة عرض تاريخ اليوم
function showDate() {

    let today = new Date();

    document.getElementById("todayDate").textContent =
        today.toLocaleDateString("ar");
}
// تشغيل الدوال عند فتح الصفحة
showDate();
displayStudents(students);
