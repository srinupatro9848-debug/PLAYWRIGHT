function myFuntion(name:string)
{
    console.log('this my function ra'+' '+name);
}
myFuntion('venky')


function myMethod(){
 
  console.log('my village')

}myMethod()


function myfuntion2(thisname:string, thisnum:number)
{
   console.log('this my '+thisnum+ 'st function ra'+' '+thisname)
}
myfuntion2('Venky', 1)
 

//Return method
function sum(a: number, b: number): number {
  return a + b ;
  
}
 sum(2,3);
let a:number=2

let b:number=3
 console.log(a+b)


 function log(msg: number):void  {
  console.log();
}log(123)