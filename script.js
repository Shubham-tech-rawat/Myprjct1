
// Search Bar
$( function() {
      var productt = [
        "Phone",
        "Television",
        "Washing Machine",
        "Bottle",
        "Lunch Box",
        "Laptop",
        "Sofa Cover",
        "AC",
        "Redmi",
        "Refrigerator",
        "Power Bank",
        "Shaker",
        "Grinder",
        "Mouse",
        "Key Board",
        "Earbuds",
        "Headphones",
        "Samsung",
        "Realme",
        "Data Cable"
        
      ];
      $( "#hlww" ).autocomplete({
        source: productt
      });
    } );



//card Slider

 "use strict";

productScroll();

function productScroll() {
  let slider = document.getElementById("slider");
  let next = document.getElementsByClassName("pro-next");
  let prev = document.getElementsByClassName("pro-prev");
  let slide = document.getElementById("slide");
  let item = document.getElementById("slide");

  for (let i = 0; i < next.length; i++) {
    //refer elements by class name

    let position = 0; //slider postion

    prev[i].addEventListener("click", function() {
      //click previos button
      if (position > 0) {
        //avoid slide left beyond the first item
        position -= 1;
        translateX(position); //translate items
      }
    });

    next[i].addEventListener("click", function() {
      if (position >= 0 && position < hiddenItems()) {
        //avoid slide right beyond the last item
        position += 1;
        translateX(position); //translate items
      }
    });
  }

  function hiddenItems() {
    //get hidden items
    let items = getCount(item, false);
    let visibleItems = slider.offsetWidth / 210;
    return items - Math.ceil(visibleItems);
  }
}


function translateX(position) {
  //translate items
  slide.style.left = position * -110 + "px";
}

function getCount(parent, getChildrensChildren) {
  //count no of items
  let relevantChildren = 0;
  let children = parent.childNodes.length;
  for (let i = 0; i < children; i++) {
    if (parent.childNodes[i].nodeType != 3) {
      if (getChildrensChildren)
        relevantChildren += getCount(parent.childNodes[i], true);
      relevantChildren++;
    }
  }
  return relevantChildren;
}

//Countdown funcion

var countDownDate = new Date("Jan 27, 2026 , 00:00:00").getTime();

var x =  setInterval(function(){
  var now = new Date().getTime();
var distance = countDownDate - now;
var days = Math.floor(distance / (1000*60*60*24));
var hour = Math.floor((distance % (1000*60*60*24))/(1000*60*60));
var minutes = Math.floor((distance % (1000*60*60))/(1000*60));
var seconds = Math.floor((distance % (1000*60))/1000);

document.getElementById("time").innerHTML = days + "d " + hour + "h " + minutes + "m " + seconds + "s " ;

if(distance < 0){
  clearInterval(x);
  documen.getElementById("time").innerHTML = "Expired";
}

},1000);

//Countdown funcion

var countDownDate = new Date("Jan 27, 2026 , 00:00:00").getTime();

var x =  setInterval(function(){
  var now = new Date().getTime();
var distance = countDownDate - now;
var days = Math.floor(distance / (1000*60*60*24));
var hour = Math.floor((distance % (1000*60*60*24))/(1000*60*60));
var minutes = Math.floor((distance % (1000*60*60))/(1000*60));
var seconds = Math.floor((distance % (1000*60))/1000);

document.getElementById("time2").innerHTML = days + "d " + hour + "h " + minutes + "m " + seconds + "s " ;

if(distance < 0){
  clearInterval(x);
  documen.getElementById("time2").innerHTML = "Expired";
}

},1000);

//Countdown funcion

var countDownDate = new Date("Jan 27, 2026 , 00:00:00").getTime();

var x =  setInterval(function(){
  var now = new Date().getTime();
var distance = countDownDate - now;
var days = Math.floor(distance / (1000*60*60*24));
var hour = Math.floor((distance % (1000*60*60*24))/(1000*60*60));
var minutes = Math.floor((distance % (1000*60*60))/(1000*60));
var seconds = Math.floor((distance % (1000*60))/1000);

document.getElementById("time3").innerHTML = days + "d " + hour + "h " + minutes + "m " + seconds + "s " ;

if(distance < 0){
  clearInterval(x);
  documen.getElementById("time3").innerHTML = "Expired";
}

},1000);

//Countdown funcion

var countDownDate = new Date("Jan 27, 2026 , 00:00:00").getTime();

var x =  setInterval(function(){
  var now = new Date().getTime();
var distance = countDownDate - now;
var days = Math.floor(distance / (1000*60*60*24));
var hour = Math.floor((distance % (1000*60*60*24))/(1000*60*60));
var minutes = Math.floor((distance % (1000*60*60))/(1000*60));
var seconds = Math.floor((distance % (1000*60))/1000);

document.getElementById("time4").innerHTML = days + "d " + hour + "h " + minutes + "m " + seconds + "s " ;

if(distance < 0){
  clearInterval(x);
  documen.getElementById("time4").innerHTML = "Expired";
}

},1000);

//Countdown funcion

var countDownDate = new Date("Jan 27, 2026 , 00:00:00").getTime();

var x =  setInterval(function(){
  var now = new Date().getTime();
var distance = countDownDate - now;
var days = Math.floor(distance / (1000*60*60*24));
var hour = Math.floor((distance % (1000*60*60*24))/(1000*60*60));
var minutes = Math.floor((distance % (1000*60*60))/(1000*60));
var seconds = Math.floor((distance % (1000*60))/1000);

document.getElementById("time5").innerHTML = days + "d " + hour + "h " + minutes + "m " + seconds + "s " ;

if(distance < 0){
  clearInterval(x);
  documen.getElementById("time5").innerHTML = "Expired";
}

},1000);


