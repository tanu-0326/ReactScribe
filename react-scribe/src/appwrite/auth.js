import conf from "../conf/conf";
import { Client, Account, ID } from "appwrite";

export class AuthService{
    client = new Client()
    account;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId)
            .setDevKey(conf.appwriteDevKey);
        
        this.account = new Account(this.client);
    }

    async createAccount({email, password, name}){
        try {
             await this.account.create({
                $id: ID.unique(),
                email,
                password,
                 name});
            
            return this.login({email, password});

        } catch (error) {
            throw new Error(error.message)
            
        }
    }

    async login({email, password}){
        try {
             return await this.account.createEmailPasswordSession({
                email: email,
                password: password,
            })
        } catch (error) {
             throw new Error(error.message);
        }
    }

    async getCurrentUser(){
        try {
            return await this.account.get()
        } catch (error) {
            console.error("getCurrentUser not working",error);
            
        }

        return null;
    }

    async logout(){
        try {
            await this.account.deleteSessions();
            
        } catch (error) {
            console.error("logout not working",error);
            
        }
    }
}


const authService = new AuthService();

export default authService;