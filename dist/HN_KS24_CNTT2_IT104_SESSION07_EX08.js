"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    accountNumber;
    balance;
    history;
    status;
    constructor(accountNumber, balance = 0, status = "active") {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = [];
        this.status = status;
    }
    deposit(amount) {
        if (amount > 0) {
            this.balance += amount;
            this.history.push(`Nap ${amount}, so du hien tai: ${this.balance}`);
        }
        else {
            console.log("So tien nap phai lon hon 0");
        }
    }
    withdraw(amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            this.history.push(`Rut ${amount}, so du hien tai: ${this.balance}`);
        }
        else {
            console.log("So tien rut khong hop le");
        }
    }
    showHistory() {
        console.log("Lich su giao dich:");
        this.history.forEach(h => console.log(h));
    }
}
class CheckingAccount extends Account {
    overdraftLimit;
    constructor(accountNumber, balance, overdraftLimit) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }
    withdraw(amount) {
        if (amount > 0 && amount <= this.balance + this.overdraftLimit) {
            this.balance -= amount;
            this.history.push(`Rut ${amount}, so du hien tai: ${this.balance}`);
        }
        else {
            console.log("Vuot qua han muc cho phep");
        }
    }
}
const acc2 = new CheckingAccount(789012, 1000, 500);
acc2.deposit(200);
acc2.withdraw(1100);
acc2.withdraw(500);
acc2.showHistory();
