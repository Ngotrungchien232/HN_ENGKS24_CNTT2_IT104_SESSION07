class Account {
    public id: number;
    public userName: string;
    private password: string;
    public isLogin: boolean;
    public role: string;

    constructor(id: number, userName: string, password: string, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }

    public login(): void {
        console.log("Phuong thuc login cua Account");
    }

    public logout(): void {
        if (this.isLogin) {
            console.log("Dang xuat thanh cong");
            this.isLogin = false;
        } else {
            console.log("Ban chua dang nhap");
        }
    }
}

class userAcc extends Account {
    public status: "active" | "banned";

    constructor(id: number, userName: string, password: string, role: string, status: "active" | "banned") {
        super(id, userName, password, role);
        this.status = status;
    }

    public override login(): void {
        if (this.status === "active") {
            this.isLogin = true;
            console.log(`Nguoi dung ${this.userName} dang nhap thanh cong`);
        } else {
            console.log(`Tai khoan ${this.userName} da bi khoa`);
        }
    }
}

class adminAcc extends Account {
    constructor(id: number, userName: string, password: string) {
        super(id, userName, password, "admin");
    }

    public banUser(user: userAcc): void {
        user.status = "banned";
        console.log(`Nguoi dung ${user.userName} da bi admin cam`);
    }
}

const user1 = new userAcc(1, "An", "123456", "user", "active");
const admin = new adminAcc(99, "AdminPro", "adminpass");

user1.login();
admin.banUser(user1);
user1.login();


