//write a function to findout a string has the even size charter or odd size character

function checCharacter(str)
{
    const size = str.length;
    if(size%2===0)
    {
        return true;
    }
    return false;
}
console.log(checCharacter('nahian'));
console.log(checCharacter('Khalid Hasan'));

function doubleOrTripple(number,doDoubled)
{
    if(doDoubled===true)
    {
        const result = number*2;
        return result;
    }
    else
    {
        const result = number*3;
        return result;
    }
}

console.log(doubleOrTripple(5,true));
console.log(doubleOrTripple(7,false));

//find out the array element using a function

function lengthOfArray(x){
    const len = x.length;
    return len;
}

let prices = [40,50,20,10,30,40,20,31,23,45,56,66,64,67];
let priceArrayLength = lengthOfArray(prices);
console.log(priceArrayLength);

// write function to get an element of an object

function getAge(person){
    const age1 = person.age;
    return age1;
}
const person = {
    name: 'shaikh al nahian',
    age: 23,
    profession: 'Developer'
}
console.log(getAge(person));

function getName(person){
    const name1 = person.name;
    return name1;
}
const person1 = {
    name: 'shaikh al nahian',
    age: 23,
    profession: 'Developer'
}
console.log(getName(person1));