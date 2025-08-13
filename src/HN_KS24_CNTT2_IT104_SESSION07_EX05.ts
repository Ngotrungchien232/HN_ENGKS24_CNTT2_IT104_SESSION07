class Account {
    public id: number;
    public userName: string;
    private password: string;
    private isLogin: boolean;
    public role: string;

    constructor(id: number, userName: string, password: string, role: string) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }

    public login() : void {
        console.log(`phuong thuc ghi de cua acccount se duoc ghi de o lop con`);
    }

    public logout(): void {
        if (this.isLogin) {
            console.log(`dang xuat thanh cong `);
            this.isLogin = false;
        } else {
            console.log(`ban chua dang nhap khong the dang xuat`);
        }
    }

}


    public logout(): void {
        if (this.isLogin) {
            console.log("Đăng xuất thành công");
            this.isLogin = false;
        } else {
            console.log("Bạn chưa đăng nhập, không thể đăng xuất");
        }
    }



class userAcc extends Account {
    public status: "active" | "banned"; 

    constructor(
        id: number,
        userName: string,
        password: string,
        role: string,
        status: "active" | "banned"
    ) {
        super(id, userName, password, role);
        this.status = status;
    }

  
    public override login(): void {
        if (this.status === "active") {
            this.isLogin = true;
            console.log(`Người dùng ${this.userName} đăng nhập thành công`);
        } else if (this.status === "banned") {
            console.log("Tài khoản đã bị khóa");
        }
    }
}


const user1 = new userAcc(1, "An", "123456", "user", "active");
user1.login();  
user1.logout();  


const user2 = new userAcc(2, "Bình", "123456", "user", "banned");
user2.login();  
user2.logout(); 