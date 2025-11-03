function changecolor1() {
  //alert("test 123");
  // document.getElementById("btn1");
  //console.log(ref);
  // ref.innerHTML = "GN";
  // ref.style.backgroundColor = "Yellow";
  document.getElementById("btn1").style.backgroundColor = "red";
}

function changecolor2() {
  document.getElementById("btn2").style.backgroundColor = "Blue";
}

function changecolor3() {
  document.getElementsByTagName("button")[2].style.backgroundColor = "green";
}
function changecolor4() {
  document.querySelector(".btn4").style.backgroundColor = "red";
  //alert("test133");
}
function changecolor5() {
  document.getElementsByClassName("btn5")[0].style.backgroundColor = "cyan";
}
function changecolor6() {
  Inn.style.backgroundColor = "hotpink";
}
function changecolor7() {
  let xyz = document.getElementById("xyz").value;
  document.getElementById("xyz").value = xyz.toUpperCase();
}
