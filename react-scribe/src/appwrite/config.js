import conf from "../conf/conf";

import {Client, ID, TablesDB, Storage, Query} from 'appwrite'

export class Service{
    client = new Client();
    tablesDB;
    storage;

    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId)
            .setDevKey(conf.appwriteDevKey);
        this.tablesDB = new TablesDB(this.client);
        this.storage = new Storage(this.client);
    }

    async createPost({title, content, featuredImage, status, userId, userName, slug}){
        try {
                const newPost =  await this.tablesDB.createRow({
                    databaseId: conf.appwriteDatabaseId,
                    tableId: conf.appwriteTableId,
                    rowId: ID.unique(),
                    data : {
                        title,
                        content,
                        featuredImage,
                        status,
                        userId,
                        userName,
                        slug,
                    }
                })

                return newPost;

        } catch (error) {
            console.error("createRow not working",error);
            
        }
    }

    async getPost(id){
        try {
            const post =  await this.tablesDB.getRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteTableId,
                rowId: id,
            })

            return post;

        } catch (error) {
            console.error("getRow not working", error);
            
        }
    }

    async updatePost(id, { title, content, featuredImage, status, userId}){
        try {
            const updatedPost =  await this.tablesDB.updateRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteTableId,
                rowId: id,
                data : {
                    title,
                    content,
                    featuredImage,
                    status,
                    userId,
                }
            })

            return updatedPost;

        } catch (error) {
            console.log("updateRow not working", error)
        }
    }

    async deletePost(id){
        try {
            await this.tablesDB.deleteRow({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteTableId,
                rowId: id,
            });
            return true;
        } catch (error) {
            console.error("deleteRow not working", error)
        }
    }

    async getPosts(queries=[]){
        try {
            const allPosts =  await this.tablesDB.listRows({
                databaseId: conf.appwriteDatabaseId,
                tableId: conf.appwriteTableId,
                queries : queries,
                total : false,
            })

            return allPosts;

        } catch (error) {
            console.error("getAllPost not working", error);
            throw error
            
        }
    }


    async uploadImage(img){
        try {
            return await this.storage.createFile({
                bucketId: conf.appwriteBucketId,
                fileId: ID.unique(),
                file: img,

            })
        } catch (error) {
            console.error("uploadimage not working", error)
        }
    }

    async deleteImage(id){
        try {
            await this.storage.deleteFile({
                bucketId: conf.appwriteBucketId,
                fileId: id,
            })
            return true
        } catch (error) {
            console.error("deleteImage not working", error);
            
        }
    }

    previewImage(id){
        try {
             return this.storage.getFileView({
                bucketId: conf.appwriteBucketId,
                fileId: id,
                
            })
        } catch (error) {
            console.error("preview not working", error);
            
        }
    }
}

const service = new Service();

export default service;