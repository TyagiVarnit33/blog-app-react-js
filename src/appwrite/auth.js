<<<<<<< HEAD
import conf from '../conf/conf.js'
import { Client, Account, ID } from 'appwrite'

export class AuthService {
    client = new Client()
    account

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectid)

        this.account = new Account(this.client)
    }

    // ✅ SIGNUP
    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create(
                ID.unique(),   // userId
                email,
                password,
                name
            )

            if (userAccount) {
                // auto login after signup
                return this.login({ email, password })
            }

            return userAccount

        } catch (error) {
            console.error("AuthService :: createAccount :: error", error)
            throw error
        }
    }

    // ✅ LOGIN
    async login({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession(
                email,
                password
            )
        } catch (error) {
            console.error("AuthService :: login :: error", error)
            throw error
        }
    }

    // ✅ GET CURRENT USER
    async getCurrentUser() {
        try {
            return await this.account.get()
        } catch (error) {
            // user not logged in → return null (not error)
            return null
        }
    }

    // ✅ LOGOUT
    async logout() {
        try {
            await this.account.deleteSessions()
        } catch (error) {
            console.error("AuthService :: logout :: error", error)
        }
    }
}

const authService = new AuthService()
=======
import conf from '../conf/conf.js'
import { Client, Account, ID } from 'appwrite'

export class AuthService {
    client = new Client()
    account

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectid)

        this.account = new Account(this.client)
    }

    // ✅ SIGNUP
    async createAccount({ email, password, name }) {
        try {
            const userAccount = await this.account.create(
                ID.unique(),   // userId
                email,
                password,
                name
            )

            if (userAccount) {
                // auto login after signup
                return this.login({ email, password })
            }

            return userAccount

        } catch (error) {
            console.error("AuthService :: createAccount :: error", error)
            throw error
        }
    }

    // ✅ LOGIN
    async login({ email, password }) {
        try {
            return await this.account.createEmailPasswordSession(
                email,
                password
            )
        } catch (error) {
            console.error("AuthService :: login :: error", error)
            throw error
        }
    }

    // ✅ GET CURRENT USER
    async getCurrentUser() {
        try {
            return await this.account.get()
        } catch (error) {
            // user not logged in → return null (not error)
            return null
        }
    }

    // ✅ LOGOUT
    async logout() {
        try {
            await this.account.deleteSessions()
        } catch (error) {
            console.error("AuthService :: logout :: error", error)
        }
    }
}

const authService = new AuthService()
>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
export default authService