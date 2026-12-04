
//Encapsulation
// Encapsulation means combining data and methods in one class and controlling access to that data.
 
// class BankAccount {
//     private balance: number = 1000;
// }
 
// const account = new BankAccount();
 
// console.log(account.balance); // Error
/*
Why? Because balance is declared as private.
How can we read the private variable without updating it?
Use a public method to return its value.
*/
// class BankAccount1 {
//     private balance: number = 1000;
 
//     showBalance() {
//         return this.balance; // this
//     }
// }

// const bal = new BankAccount1()

// console.log(bal.showBalance())



//method overridding
 
class Car {
 
//vairables
//name:string='AUDI';
 
//methods

drive(key:string) : void
 
drive(key:number) : void
 

drive(key:any)
{
if(typeof key==='string'){
console.log('this is string')

}

else if(typeof key==='number'){

console.log('this is number')

}

}


}
 
const obj = new Car();
 obj.drive(123);
console.log(obj.drive)