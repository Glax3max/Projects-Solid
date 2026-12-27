interface Repository{
    save():void;
}

class UserController {
    constructor(private userService:UserService){}
    save() {
        console.log("User controlled");
        this.userService.save();
    }
}

class UserService {
    constructor(private respository:Repository) {}
    save() {
        console.log("User Serviced");
        this.respository.save();
    }
}

class UserRepository implements Repository{
    save() {
        console.log("User repository")
    }
}

class PostgresRepo implements Repository {
    save() {
        console.log("Postgres repo");
    }
}

const postgresRepository = new PostgresRepo();
const userService = new UserService(postgresRepository);
const userController = new UserController(userService);

userController.save();