import { Injectable } from "@nestjs/common";
import { Register } from "DTO/user.register.dto";
import { PrismaService } from "../prisma/prisma.service";
import bcrypt from "bcrypt"
import { Login } from "DTO/user.login.dto";

@Injectable()
export class UsersService {
    constructor(private prisma : PrismaService) {};

    async register({email, password, name} : Register) {
        try {
            const hashedPassword = await bcrypt.hash(password,10);
            return await this.prisma.users.create({
                data : {
                    email,
                    name,
                    password : hashedPassword
                }
            })
        } catch (error) {
            console.log(error)
            throw new Error("Error in register : " + error)
        }
    }

    async login({email,password} : Login) {
        try {
            const user = await this.prisma.users.findUnique({
                where : {
                    email
                },
                select : {
                    user_id : true,
                    email : true,
                    name : true,
                    password : true
                }
            })
            if(!user) {
                throw new Error("USER_NOT_FOUND")
            }

            const isValid = await bcrypt.compare(password,user.password);

            if(!isValid) {
                throw new Error("INVALID_PASSWORD")
            }

            return user;
        } catch (error) {
            throw error;
        }
    }
}