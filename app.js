/* var randomNumber=Math.floor(Math.random()*11)

alert("The Random number is :"+randomNumber+"\n")

var input

for(var i=1; i<=3;i++){

    input=+prompt("Please Enter your input number :")

    if(input==randomNumber){
    
    document.write("You Guess in attempt  "+ i )
    break;

    }else if(i>=3){
      
        document.write("You lose the match")

    }

}

*/


/*
var randomNumber=Math.floor(Math.random()*11)

var chance=3

for(var i=0; i<3;i++){

var input=+prompt(" Enter Number Between 1 to 10 "+"\n"+randomNumber)
if(input==randomNumber){

    alert("Good you win "+" Chance Left: "+(chance-1))
    break
}else{

    chance--
    if(i==2){

        alert("You lose Match ")
    }else{

        alert("Try Again !")
    }


}

}

*/

// var num1=25

// document.write(Math.sqrt(num1)+"<br/>")

// var num2=27

// document.write(Math.cbrt(num2)+"<br/>")

// var num3=2

// document.write(Math.pow(num3,5)+"<br/>")

/*
var userInput=+prompt("Please Enter Any Number :")

var inputPower=+prompt("Please Enter Power to Number :")

var re=Math.pow(userInput,inputPower)

document.write(" Number is  :"+userInput+" <br> ")

document.write(" Power on it is   :"+inputPower+" <br> ")

document.write(userInput+"<sup>"+inputPower+" </sup> = ")

document.write(" The output is :"+re)

*/

/*
var date=new Date()

document.write(date)
var str=date.toString();

document.write("<br/>The Day is "+str.slice(0,3))

document.write("<br/>The Month is "+str.slice(4,7))

document.write("<br/>The Year is "+str.slice(11,15))

*/

/*

var date=new Date()

document.write(date.toLocaleTimeString())

document.write("<br>"+date.getHours()+" : "+date.getMinutes()+" : "+date.getSeconds())

var date1=new Date("17 December 1988")

document.write("<br>"+date1)

*/

var dateInput=prompt("Enter your date of birth :")

var monthInput=prompt("Enter your month of birth :")

var yearInput=prompt("Enter your year of birth :")

var date=new Date(dateInput+" "+monthInput+" "+yearInput)

document.write(date.toString().slice(0,4))