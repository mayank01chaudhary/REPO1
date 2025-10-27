var no = Math.floor(Math.random()*6)+1;
var randomdice1 = "dice"+no+".png";
var randomimagesource = "./images/"+randomdice1;
var img1 = document.querySelectorAll("img")[0];
img1.setAttribute("src",randomimagesource);

var no2 = Math.floor(Math.random()*6)+1;
var randomdice2 = "dice"+no2+".png";
var randomimagesource2 = "./images/"+randomdice2;
var img2 = document.querySelectorAll("img")[1];
img2.setAttribute("src",randomimagesource2);

if(no>no2){
    document.querySelector("h1").innerHTML = "🚩 Player 1 Wins!";
}

else if(no<no2){
    document.querySelector("h1").innerHTML = "🚩 Player 2 Wins!";
}
else {
    document.querySelector("h1").innerHTML = "Draw";
}