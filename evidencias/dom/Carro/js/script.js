const redcolor = document.querySelector(".red");
const blackcolor = document.querySelector(".black");
const imagecard = document.querySelector(".product-image");
const feedbackBtn = document.querySelector(".feedback");
const graycolor = document.getElementsByClassName("gray");
const cartButton = document.getElementById("button");
const itemTang = document.getElementsByTagName("h3")[0];

redcolor.addEventListener("click", function(){
    cartButton.style.background = "red";
    itemTang.style.backgroundColor = "red";
    imagecard. style. backgroundImage = 'url("https://imagenes.autobild.es/files/image_640_360/uploads/imagenes/2025/09/30/68e34f663f5f2.jpeg")';
});

graycolor[0].addEventListener("click", function (){
    cartButton.style.background = "gray";
    itemTang.style.backgroundColor = "gray";
    imagecard. style.backgroundImage = 'url("https://sf1.sportauto.fr/wp-content/uploads/sportauto/2024/12/mansory-lamborghini-revuelto-1.png")';
});

blackcolor.addEventListener("click", function (){
    cartButton.style.background = "black";
    itemTang.style.backgroundColor = "black" ;
    imagecard. style. backgroundImage = 'url("https://acnews.blob.core.windows.net/imgnews/medium/NAZ_f102dd608d644663b6647b0d3e075a0a.webp")';
});

const cart = () => {
    cartButton.style.display = "none";
    feedbackBtn.style.display = "block";
};
cartButton.addEventListener("click",cart );

const feedback = () => {
    cartButton.style.display = "block";
    feedbackBtn.style.display = "none";
};

feedbackBtn.addEventListener("click", feedback);
