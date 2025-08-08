//...................function.............

// funtion is:

// 1.block of code with reuseability
// 2.block of code with readability

// function ---> function is a block of code.

// function has:

// -->parameter
// -->body
// -->argument
// -->return
// -->reuseability
// -->function keyword
// -->fuction name
// -->to use function...we have to call it.

//let see a fuction

//declare a function first
//with in first bracket() we have to give parameter variable like (x,y) to pass the argument
function fanOffKor(){
    //this part is called block of code
    console.log('bosa thake utho');
    console.log('switch er kace jaw');
    console.log('switch select koro');
    console.log('switch off koro');
    console.log('follow the next command or ja mone cay ta koro');
}

//to use the function we have to call the function with or without pass the argument.

fanOffKor();

//now we wiil see by declare parameter variable and passing the arguments

function square(number)
{
    const result = number*number;
    console.log("The square of",number,"=",result);
}
square(4);
square(10);
square(405);