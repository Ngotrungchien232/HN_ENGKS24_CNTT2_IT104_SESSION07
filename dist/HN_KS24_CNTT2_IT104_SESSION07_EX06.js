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
        console.log("Phuong thuc login cua Account");
    }
    logout() {
        if (this.isLogin) {
            console.log("Dang xuat thanh cong");
            this.isLogin = false;
        }
        else {
            console.log("Ban chua dang nhap");
        }
    }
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
            console.log(`Nguoi dung ${this.userName} dang nhap thanh cong`);
        }
        else {
            console.log(`Tai khoan ${this.userName} da bi khoa`);
        }
    }
}
class adminAcc extends Account {
    constructor(id, userName, password) {
        super(id, userName, password, "admin");
    }
    banUser(user) {
        user.status = "banned";
        console.log(`Nguoi dung ${user.userName} da bi admin cam`);
    }
}
const user1 = new userAcc(1, "An", "123456", "user", "active");
const admin = new adminAcc(99, "AdminPro", "adminpass");
user1.login();
admin.banUser(user1);
user1.login();
