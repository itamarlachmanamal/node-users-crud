let users = [];
let nextId = 1;

class User {
    constructor(name, email, password, tel) {
        this.id = nextId++;
        this.name = name;
        this.email = email;
        this.password = password;
        this.tel = tel;
    }

    static getAll() {
        return users;
    }

    static create(data) {
        const user = new User(
            data.name,
            data.email,
            data.password,
            data.tel
        );
        users.push(user);
        return user;
    }

    static update(id, data) {
        const user = users.find(u => u.id === id);
        if (!user) return null;

        user.name = data.name ?? user.name;
        user.email = data.email ?? user.email;
        user.password = data.password ?? user.password;
        user.tel = data.tel ?? user.tel;

        return user;
    }

    static delete(id) {
        const index = users.findIndex(u => u.id === id);
        if (index === -1) return false;
        users.splice(index, 1);
        return true;
    }
}

module.exports = User;
