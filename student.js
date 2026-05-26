const students =[
    {
       id: 1,
       name: "Aarav Sharma",
       age: 20,
       course: "BCA",
       year: "2st year",
       skills: ["python","C","DBMS"],
       attendance: 85,
       isActive: true,
       profilePic: "https://randomuser.me/api/portraits/men/1.jpg"
    },
    { 
       id: 3,
       name: "Priya Singh",
       age: 22,
       course: "BCA",
       year: "3nd year",
       skills: ["Node.js","MongoDB","Express"],
       attendance: 76,
       isActive: false,
       profilePic: "https://randomuser.me/api/portraits/women/2.jpg"
    },{
       id: 1,
       name: "Rahul Kumar",
       age: 20,
       course: "BCA",
       year: "1nd year",
       skills: ["Python","C++","HTML","CSS"],
       attendance: 95,
       isActive: true,
       profilePic: "https://randomuser.me/api/portraits/men/3.jpg"
    },{
       id: 1,
       name: "Sneha Verma",
       age: 20,
       course: "BCA",
       year: "2nd year",
       skills: ["UI/UX","Figma","CSS"],
       attendance: 88,
       isActive: true,
       profilePic: "https://randomuser.me/api/portraits/women/4.jpg"
    }
];

let index = 0;

function showStudent(){
    let s = students[index];

    document.getElementById("name").innerText = s.name;
    document.getElementById("img").src = s.profilePic;
    document.getElementById("course").innerText = "Course: " + s.course;
    document.getElementById("year").innerText = "year: " + s.year;
    document.getElementById("skills").innerText = "Skills: " + s.skills.join(",");
    document.getElementById("attendance").innerText = "Attendance: " + s.attendance + "%";
}

function nextStudent(){
    index++;
    if(index>=students.length){
        index = 0;
    }
    showStudent();
}
showStudent();