console.log("Coffee Culture Café Website Loaded");
document.getElementById("reservationForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const name =
    document.getElementById("name").value;

    alert(
        "Thank you, " +
        name +
        "! Your table reservation has been received."
    );

    this.reset();
});
const topBtn =
document.getElementById("topBtn");

window.onscroll = function(){

    if(document.body.scrollTop > 300 ||
       document.documentElement.scrollTop > 300){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";
    }
};

topBtn.onclick = function(){

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

};
