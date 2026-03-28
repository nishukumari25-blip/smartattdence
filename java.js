
document.body.style.fontFamily = "Arial";
document.body.style.textAlign = "center";
document.body.style.background = "#eee";


let box=document.createElement("div")
box.style.background="white"
box.style.width="300px"
box.style.padding="10px"
box.style.margin="100px auto"
box.style.borderRadius="10px"


document.body.appendChild(box);

let heading = document.createElement("h2");
heading.innerText = "Smart Attendance";
heading.style.background="white";
heading.style.margin="20px";
heading.style.padding="10px";

box.appendChild(heading);

let input = document.createElement("input");
input.placeholder = "Enter your name";
input.style.padding = "8px";
input.style.width = "80%";
box.appendChild(input);

let btn = document.createElement("button");
btn.innerText = "Mark Attendance";
btn.style.padding = "10px";
btn.style.margin = "10px";
btn.style.background = "black";
btn.style.color = "white";
btn.style.border = "none";
btn.style.cursor = "pointer";
btn.style.borderRadius="10px";
box.appendChild(btn);
let listHeading = document.createElement("h4");
listHeading.innerText = "Attendance List";
listHeading.style.color = "black"; 
listHeading.style.background="lightgrey"
listHeading.style.padding="10px"
listHeading.style.marginTop = "5px";
box.appendChild(listHeading);

let table = document.createElement("table");
table.style.marginTop = "20px";
table.style.width = "100%";
table.style.background = "white";

box.appendChild(table);

// Header row
let header = document.createElement("tr");

let th1 = document.createElement("th");
th1.innerText = "Name";
th1.style.color="black"

let th2 = document.createElement("th");
th2.innerText = "Date";

let th3 = document.createElement("th");
th3.innerText = "Time";

header.appendChild(th1);
header.appendChild(th2);
header.appendChild(th3);

table.appendChild(header);

btn.addEventListener("click", function () {
    let name = input.value;

    if (name === "") {
        alert("Enter name");
        return;
    }

    let now = new Date();

    let date = now.toLocaleDateString();
    let time = now.toLocaleTimeString();

    let row = document.createElement("tr");

    let td1 = document.createElement("td");
    let td2 = document.createElement("td");
    let td3 = document.createElement("td");

    td1.innerText = name;
    td2.innerText = date;
    td3.innerText = time;

    row.appendChild(td1);
    row.appendChild(td2);
    row.appendChild(td3);

    table.appendChild(row);

    input.value = "";
});

