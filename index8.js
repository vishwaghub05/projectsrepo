/*const newH1 = document.createElement("h1");
newH1.textContent ="Say My Name";
newH1.id="myH1";
newH1.style.color ="green";
newH1.style.textAlign = "center";*/

//document.body.prepend(newH1);
//document.body.append(newH1);
//document.getElementById("box1").append(newH1);
//document.getElementById("box1").prepend(newH1);

//const box2 = document.getElementById("box2");
//document.body.insertBefore(newH1,box2);

//const boxes = document.querySelectorAll(".box");
//document.body.insertBefore(newH1,boxes[3]);

//document.body.append(newH1);
//document.body.removeChild(newH1);

//document.getElementById("box1").append(newH1);
//document.getElementById("box1").removeChild(newH1);

const newListItem = document.createElement("li");
newListItem.textContent = "brinjal";
newListItem.style.color ="violet";
newListItem.id ="brinjal";

 const veggies = document.querySelectorAll("#veggies li");
 document.getElementById("veggies").insertBefore(newListItem,veggies[0]);
