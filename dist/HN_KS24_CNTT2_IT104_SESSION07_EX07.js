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
class SavingAccount extends Account {
    interestRate;
    constructor(accountNumber, balance, interestRate) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }
    withdraw(amount) {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            if (this.balance < 0)
                this.balance = 0;
            this.history.push(`Rut ${amount}, so du hien tai: ${this.balance}`);
        }
        else {
            console.log("So tien rut khong hop le");
        }
    }
}
const acc1 = new SavingAccount(123456, 1000, 0.05);
acc1.deposit(500);
acc1.withdraw(300);
acc1.withdraw(1500);
acc1.showHistory();
