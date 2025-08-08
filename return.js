function tenTimes(number){
    const result = number*10;
    return result;
}
const theNumber = tenTimes(20);
console.log(theNumber);

function cutHalf(number)
{
    const half = number/2;
    return half;
}
const dividedPart = cutHalf(5);
console.log(dividedPart);

function add1(price1, price2)
{
    return price1 + price2;
}
const bill = add1(30,40);
console.log(bill);

function doMath(x,y){
    const sum = x+y+y;
    const diff =sum - y;
    const mult = diff*2;
    const result = mult/3;
    return result;
}
const result = doMath(30,40);
console.log(result);