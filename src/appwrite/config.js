<<<<<<< HEAD
import conf from '../conf/conf.js';
import { Client,ID,Databases,Storage,Query} from 'appwrite';

export class Service{
    client = new Client();
    databases;
    bucket;

    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectid);
        this.databases = new Databases(this.client)
        this.bucket = new Storage(this.client)
    }

    async createPost({title,slug,content,featuredImage,status,userId}){
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseid,
                conf.appwriteCollectionid,
                slug,
                {
                    title,
                    slug,
                    content,
                    featuredImage,
                    status,
                    authorId: userId 
                }
            )
        } catch (error) {
            console.log("Appwrite service :: createPost :: error" , error);
        }

    }

    async updatePost(slug,{title,content,featuredImage,status}){
        try {
            return await this.databases.updateDocument(
            conf.appwriteDatabaseid,
            conf.appwriteCollectionid,
            slug,
            {
                title,
                content,
                featuredimage: featuredImage,
                status
            }
        )
        } catch (error) {
            console.log("Appwrite service :: updatePost :: error" , error);
        }
    }

    async deletePost(slug){
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseid,
                conf.appwriteCollectionid,
                slug
            )
            return true
        } catch (error) {
            console.log("Appwrite service :: deletePost :: error" , error);
            return false
        }
    }

    async getPost(slug){
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseid,
                conf.appwriteCollectionid,
                slug
            )
        } catch (error) {
            console.log("Appwrite service :: getPost :: error" , error);
            return false
        }
    }

    async getPosts(Queries = [Query.equal("status","published")]){
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseid,
                conf.appwriteCollectionid,
                Queries,

            )
        } catch (error) {
            console.log("Appwrite service :: getPosts :: error" , error);
            return false
        }
    }


    // file upload services

    async uploadfile(file){
        try {
            return await this.bucket.createFile(
                conf.appwriteBucketid,
                ID.unique(),
                file
            )
        } catch (error) {
            console.log("Appwrite service :: uploadfile :: error" , error);
            return false
        }
    }

    async deleteFile(fileId){
        try {
            await this.bucket.deleteFile(
                conf.appwriteBucketid,
                fileId
            )
            return true
        } catch (error) {
            console.log("Appwrite service :: deleteFile :: error" , error);
            return false
        }
    }

    getFilePreview(fileId){
        return this.bucket.getFileView(
            conf.appwriteBucketid,
            fileId
        )
    }

}


const service = new Service()
=======
import conf from '../conf/conf.js';
import { Client,ID,Databases,Storage,Query} from 'appwrite';

export class Service{
    client = new Client();
    databases;
    bucket;

    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectid);
        this.databases = new Databases(this.client)
        this.bucket = new Storage(this.client)
    }

    async createPost({title,slug,content,featuredImage,status,userId}){
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseid,
                conf.appwriteCollectionid,
                slug,
                {
                    title,
                    slug,
                    content,
                    featuredImage,
                    status,
                    authorId: userId 
                }
            )
        } catch (error) {
            console.log("Appwrite service :: createPost :: error" , error);
        }

    }

    async updatePost(slug,{title,content,featuredImage,status}){
        try {
            return await this.databases.updateDocument(
            conf.appwriteDatabaseid,
            conf.appwriteCollectionid,
            slug,
            {
                title,
                content,
                featuredimage: featuredImage,
                status
            }
        )
        } catch (error) {
            console.log("Appwrite service :: updatePost :: error" , error);
        }
    }

    async deletePost(slug){
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseid,
                conf.appwriteCollectionid,
                slug
            )
            return true
        } catch (error) {
            console.log("Appwrite service :: deletePost :: error" , error);
            return false
        }
    }

    async getPost(slug){
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseid,
                conf.appwriteCollectionid,
                slug
            )
        } catch (error) {
            console.log("Appwrite service :: getPost :: error" , error);
            return false
        }
    }

    async getPosts(Queries = [Query.equal("status","published")]){
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseid,
                conf.appwriteCollectionid,
                Queries,

            )
        } catch (error) {
            console.log("Appwrite service :: getPosts :: error" , error);
            return false
        }
    }


    // file upload services

    async uploadfile(file){
        try {
            return await this.bucket.createFile(
                conf.appwriteBucketid,
                ID.unique(),
                file
            )
        } catch (error) {
            console.log("Appwrite service :: uploadfile :: error" , error);
            return false
        }
    }

    async deleteFile(fileId){
        try {
            await this.bucket.deleteFile(
                conf.appwriteBucketid,
                fileId
            )
            return true
        } catch (error) {
            console.log("Appwrite service :: deleteFile :: error" , error);
            return false
        }
    }

    getFilePreview(fileId){
        return this.bucket.getFileView(
            conf.appwriteBucketid,
            fileId
        )
    }

}


const service = new Service()
>>>>>>> 205dadaabe4efdf4cd52e649dd8216445558cd9a
export default service