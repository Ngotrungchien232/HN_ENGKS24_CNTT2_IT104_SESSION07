class Account {
    public accountNumber: number;
    protected balance: number;
    protected history: string[];
    protected status: string;

    constructor(accountNumber: number, balance: number = 0, status: string = "active") {
        this.accountNumber = accountNumber;
        this.balance = balance;
        this.history = [];
        this.status = status;
    }

    public deposit(amount: number): void {
        if (amount > 0) {
            this.balance += amount;
            this.history.push(`Nap ${amount}, so du hien tai: ${this.balance}`);
        } else {
            console.log("So tien nap phai lon hon 0");
        }
    }

    public withdraw(amount: number): void {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            this.history.push(`Rut ${amount}, so du hien tai: ${this.balance}`);
        } else {
            console.log("So tien rut khong hop le");
        }
    }

    public showHistory(): void {
        console.log("Lich su giao dich:");
        this.history.forEach(h => console.log(h));
    }
}

class CheckingAccount extends Account {
    public overdraftLimit: number;

    constructor(accountNumber: number, balance: number, overdraftLimit: number) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }

    public override withdraw(amount: number): void {
        if (amount > 0 && amount <= this.balance + this.overdraftLimit) {
            this.balance -= amount;
            this.history.push(`Rut ${amount}, so du hien tai: ${this.balance}`);
        } else {
            console.log("Vuot qua han muc cho phep");
        }
    }
}

const acc2 = new CheckingAccount(789012, 1000, 500);
acc2.deposit(200);
acc2.withdraw(1100);
acc2.withdraw(500);
acc2.showHistory();
