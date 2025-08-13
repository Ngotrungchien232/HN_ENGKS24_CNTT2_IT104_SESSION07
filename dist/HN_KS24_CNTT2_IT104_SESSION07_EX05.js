"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });
class Account {
    id;
    userName;
    password;
    isLogin;
    role;
    constructor(id, userName, password, role) {
        this.id = id;
        this.userName = userName;
        this.password = password;
        this.isLogin = false;
        this.role = role;
    }
    login() {
        console.log(`phuong thuc ghi de cua acccount se duoc ghi de o lop con`);
    }
    logout() {
        if (this.isLogin) {
            console.log(`dang xuat thanh cong `);
            this.isLogin = false;
        }
        else {
            console.log(`ban chua dang nhap khong the dang xuat`);
        }
    }
}
logout();
void {
    : .isLogin
};
{
    console.log("Đăng xuất thành công");
    this.isLogin = false;
}
{
    console.log("Bạn chưa đăng nhập, không thể đăng xuất");
}
class userAcc extends Account {
    status;
    constructor(id, userName, password, role, status) {
        super(id, userName, password, role);
        this.status = status;
    }
    login() {
        if (this.status === "active") {
            this.isLogin = true;
            console.log(`Người dùng ${this.userName} đăng nhập thành công`);
        }
        else if (this.status === "banned") {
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
