//write a function to add all number in the array

function sumOfNumber(numbers)
{
    let sum = 0;
    for(const number of numbers)
    {
        sum = sum + number;
    }
    return sum;
}
const ages = [20,23,34,55,67,33,25];
console.log('sum of the array:',sumOfNumber(ages));

// find ot the even number from an array

function evenNumberOnly(numbers){
    let even =[];
    for(const number of numbers)
    {
        if(number%2===0)
        {
            even.push(number);
        }
    }
    return even;
}
console.log(evenNumberOnly(ages));

//function for sum of even number form the array

function sumOfEvenNumber(numbers){
    let sum = 0;
    for(const number of numbers)
    {
        if(number%2===0){
            sum = sum + number;
        }
    }
    return sum;
}
console.log('sum of the even number from the array:',sumOfEvenNumber(ages));