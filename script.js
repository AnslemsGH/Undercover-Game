window.onload= function(){
document.getElementById('subtract').addEventListener('click',()=> calc('subtract'));
document.getElementById('add').addEventListener('click',()=> calc('add'));
};

//displaying and hiding the rules
document.querySelector('nav ul li:nth-child(2)').addEventListener('click', () => {
    document.getElementById('rules').style.display = "block";
});

document.getElementById('closerules').addEventListener('click', () => {
    document.getElementById('rules').style.display = "none";
});

//getting screens to display in sequence.
var screen1=document.getElementById('screen1');
var screen2=document.getElementById('screen2');
var screen3=document.getElementById('screen3');

//setting count at the begining and current player to display and use further.
var count = 0;
var currentplayer = 1;

//creating arrays for the words to be chosen for random assignment and storing the names of the players.
var words = ["Japanese","Da Vinci","Instagram","Anime","Vodka","Hamster", "Galaxy","Gymnast","Starbucks","Sushi"];
var assign = [];
var names = [];


//function to display the count real time and set validation on number of players.
function calc(action){

    if(action=='add'){
    count = count + 1;
    document.getElementById('displaycount').innerHTML = count;
    document.getElementById('error').innerHTML="";
    }
    else{
        if(count<1){
            document.getElementById('displaycount').innerHTML =0;            
            document.getElementById('error').innerHTML = "Players cannot be negative!";
        }
        else{
        count = count - 1;
        document.getElementById('displaycount').innerHTML = count;   
        document.getElementById('error').innerHTML="";
        }
    }

};

//logic to have another validation on clicking start button and getting assignment for the number of players.
document.getElementById('start').addEventListener('click',()=> addplayers());

function addplayers(){

    console.log(count);
    if(count<3){
        document.getElementById('error').innerHTML = "Please select atleast 3 Players!";
        return;
    }

    var chosenword = words[Math.floor(Math.random()*words.length)];
    console.log(chosenword);

    var undercover = Math.floor(Math.random()*count);
    console.log(undercover+1);

    assign = [];
    for(let i=0; i<count; i++){
        assign.push(i===undercover ? "" : chosenword);
    }

    players();
}

function players(){
    screen1.style.display = "none";
    screen2.style.display="block";
    screen3.style.display="none"

    document.getElementById('number').innerHTML = currentplayer;
    document.getElementById('playername').value = "";
};

//logic to have name validation and save the name into the array also display the secret word to the player. It also hides the done button once the last player gets the word for the game to restart.
document.getElementById('ok').addEventListener('click',()=> secret());

function secret(){

    var name = document.getElementById('playername').value.trim();

    if(name==""){
        document.getElementById('error2').innerHTML = "Please enter your name!";
        return;
    }

    names.push(name);

    console.log(names);

    document.getElementById('secret').innerHTML= assign[currentplayer-1] || "!!You are Undercover!!";

    if (currentplayer === count) {
        document.getElementById('done').style.display = "none";
    } else {
        document.getElementById('done').style.display = "inline-block";
    }

    screen1.style.display = "none";
    screen2.style.display = "none";
    screen3.style.display = "block";
}



//logic to go back to add names and get word or main screen when done with all players
document.getElementById('done').addEventListener('click',()=> nextplayers());

function nextplayers(){
    currentplayer = currentplayer+1;
    if(currentplayer<=count){
        players();
    }
    else{
        count=0;
        currentplayer = 1;
        names = [];
        screen1.style.display = "block";
        screen2.style.display = "none";
        screen3.style.display = "none";

    }
}

//logic to reset the game
document.getElementById('restart').addEventListener('click', () => {
    count = 0;
    currentplayer = 1;
    assign = [];
    names = [];

    document.getElementById('displaycount').innerHTML = 0;
    document.getElementById('error').innerHTML = "";
    document.getElementById('error2').innerHTML = "";

    screen1.style.display = "block";
    screen2.style.display = "none";
    screen3.style.display = "none";
});

