import { Injectable } from '@nestjs/common';
import { User } from './user.entity';

@Injectable()
export class UserService {
    public users: any[] = [{
        username: "User1",
        password: "admin",
        email: "user1@gmail.com",
        roles: "admin",
        age: 21
    },
    {
        username: "User2",
        password: "admin",
        email: "user2@gmail.com",
        roles: "user",
        age: 22
    }, {
        username: "User3",
        password: "admin",
        email: "user3@gmail.com",
        roles: "manager",
        age: 23
    }]
    
    async getByUserName(userName: string): Promise<User> {
        return await this.users.find((user) => { return user.username == userName })
    }
    async registerUser(payload: any): Promise<any> {
        try {

        } catch (error) {
            // throw new un
        }
        return true
    }
}
