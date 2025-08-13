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

class SavingAccount extends Account {
    public interestRate: number;

    constructor(accountNumber: number, balance: number, interestRate: number) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }

    public override withdraw(amount: number): void {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            if (this.balance < 0) this.balance = 0;
            this.history.push(`Rut ${amount}, so du hien tai: ${this.balance}`);
        } else {
            console.log("So tien rut khong hop le");
        }
    }
}

const acc1 = new SavingAccount(123456, 1000, 0.05);
acc1.deposit(500);
acc1.withdraw(300);
acc1.withdraw(1500);
acc1.showHistory();
