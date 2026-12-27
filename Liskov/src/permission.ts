export class BaseUser {
    getRole() {
        console.log("Base User role");
    }
}

export class User extends BaseUser{

    getAccessLevel() {
        console.log("User access level");
    }

    getRole() {
        console.log("Get role.")
    }
}

export class Admin extends User {
    getAccessLevel() {
        console.log("Admin access level");
    }

    getRole() {
        console.log("Admin role");
    }
}

export class Customer extends BaseUser {
     getRole() {
        console.log("Customer role");
     }
}

