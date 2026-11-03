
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
name:string='AUDI';
 
//methods
drive(username:string){
console.log('drive method');
}
 
// drive(key:number){
// console.log('drive method');
// }
 
}
 
const obj = new Car();
 obj.drive('venky');

//console.log(obj.drive('venky'))