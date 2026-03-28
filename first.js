document.body.style.background = "linear-gradient(to right, #667eea, #764ba2)";

const container = document.createElement("div");
document.body.append(container);
container.style.width = "40vh";
container.style.height = "auto";
container.style.backgroundColor = "#ffffff";
container.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
container.style.padding = "20px";
container.style.border = "none";
container.style.borderRadius = "10px";
container.style.margin = "15rem auto";

const headerSection = document.createElement("header");
container.append(headerSection);
headerSection.style.borderBottom = "1px solid #4f46e5"

const title = document.createElement("h1");
headerSection.append(title);
title.textContent = "Student Attendance Tracker";
title.style.textAlign = "center";

const loginBox = document.createElement("div");
container.appendChild(loginBox);
loginBox.style.width = "80%";
loginBox.style.backgroundColor = "#ffffff";
loginBox.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
loginBox.style.padding = "10px";
loginBox.style.border = "none";
loginBox.style.borderRadius = "5px";
loginBox.style.margin = "1rem auto";

const heading1 = document.createElement("h2");
loginBox.appendChild(heading1);
heading1.textContent = "Attendance Login"
heading1.style.color = "#4f46e5";
heading1.style.textAlign = "center";

const inputBox = document.createElement("input");
loginBox.appendChild(inputBox);
inputBox.type = "text";
inputBox.placeholder = "Enter Your Name";
inputBox.style.padding = "7px";
inputBox.style.width = "80%";
inputBox.style.borderRadius = "4px";
inputBox.style.display = "block";
inputBox.style.margin = "1em 2em 1em 2em"

const loginBtn = document.createElement("button");
loginBox.appendChild(loginBtn);
loginBtn.textContent = "Login";
loginBtn.style.fontSize = "20px";
loginBtn.style.fontWeight = "550"
loginBtn.style.width = "50%";
loginBtn.style.padding = "8px";
loginBtn.style.borderRadius = "20px"
loginBtn.style.margin = "1em 4em 1em 5em";
loginBtn.style.display = "block";
loginBtn.style.margin = "1em auto";
loginBtn.style.background = "linear-gradient(to right, #d8765d, #f1a062)";
loginBtn.style.color = "#fff";

const dashBoard = document.createElement("div");
container.appendChild(dashBoard);
dashBoard.style.width = "80%";
dashBoard.style.backgroundColor = "#ffffff";
dashBoard.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
dashBoard.style.padding = "20px";
dashBoard.style.border = "none";
dashBoard.style.borderRadius = "5px";
dashBoard.style.margin = "1rem auto";
dashBoard.style.display = "none";

const heading2 = document.createElement("h2");
dashBoard.appendChild(heading2);
heading2.style.color = "#4f46e5";
heading2.style.textAlign = "center";

const markBtn = document.createElement("button");
markBtn.textContent = "Mark Attendance";
dashBoard.append(markBtn);
markBtn.style.fontSize = "20px";
markBtn.style.fontWeight = "550"
markBtn.style.width = "70%";
markBtn.style.padding = "8px";
markBtn.style.borderRadius = "20px"
markBtn.style.margin = "1em 4em 1em 5em";
markBtn.style.display = "block";
markBtn.style.margin = "1em auto";
markBtn.style.background = "linear-gradient(to right, #42ba94, #185a9d)";
markBtn.style.color = "#fff";

const showAttendance = document.createElement("div");
container.appendChild(showAttendance);
showAttendance.style.width = "80%";
showAttendance.style.backgroundColor = "#ffffff";
showAttendance.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
showAttendance.style.padding = "20px";
showAttendance.style.border = "none";
showAttendance.style.borderRadius = "5px";
showAttendance.style.margin = "1rem auto";
showAttendance.style.display = "none";

const heading3 = document.createElement("h2");
showAttendance.appendChild(heading3);
heading3.textContent = "Attendance Marked!"
heading3.style.color = "#4f46e5";
heading3.style.textAlign = "center";

const time = document.createElement("p");
showAttendance.appendChild(time);
time.style.textAlign = "center";
time.style.fontSize = "20px";
time.style.fontWeight = "550";

loginBtn.addEventListener("click", function () {

    if (inputBox.value == "") {
        alert("Please Enter Your Name");
        return;
    } else {
        heading2.innerText = "Welcome " + inputBox.value + " !";
        loginBox.style.display = "none";
        dashBoard.style.display = "block";
    }

})

markBtn.addEventListener("click", function () {
    showAttendance.style.display = "block";
    dashBoard.style.display = "none";
    time.innerText = "Time: " + new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
    });
})
