const express = require("express");
const ObjectId = require("mongodb").ObjectId;
const database = require("./connect");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken"); 
require('dotenv').config({ path: './config.env' });

let userRoutes = express.Router();
const SALT_ROUNDS = 6;
//#1 Get all users
// http://localhost:3000/users
userRoutes.route("/users").get( async (request , response) => {
    let db = database.getDb()
    let data = await db.collection("users").find({}).toArray();
    if(data.length > 0){
        response.json(data);
    }else{
        throw new Error("Data was not found :(");
    }
})
//#2 Get a single user
userRoutes.route("/users/:id").get( async (request , response) => {
    let db = database.getDb()
    let data = await db.collection("users").findOne({_id: new ObjectId(request.params.id)});
    if(Object.keys(data).length > 0){
        response.json(data);
    }else{
        throw new Error("Data was not found :(");
    }
})
//#3 Create a new user
userRoutes.route("/users").post( async (request , response) => {
    let db = database.getDb()

    const takenemail = await db.collection("users").findOne({email: request.body.email});
    if(takenemail){
        return response.status(400).json({message: "Email already taken"});
    }

    const hash = await bcrypt.hash(request.body.password,SALT_ROUNDS);
    let mongoOject = {
        name : request.body.name,
        email: request.body.email,
        password : hash,
        joinDate : new Date(),
        posts : []
    }
    let data = await db.collection("users").insertOne(mongoOject);
    response.json(data);
})
//#4 Update a user
userRoutes.route("/users/:id").put( async (request , response) => {
    let db = database.getDb()
    const takenemail = await db.collection("users").findOne({email:request.body.email})
    if(takenemail && takenemail._id.toString() !== request.params.id){
        response.status(400).json({message: "Email already taken"});
    }else{
        const hash = await bcrypt.hash(request.body.password,SALT_ROUNDS);
        let mongoOject = {
            $set : {
            name : request.body.name,
            email: request.body.email,
            password : hash,
            joinDate : request.body.joinDate,
            posts : request.body.posts
            }
        }
        let data = await db.collection("users").updateOne({_id: new ObjectId(request.params.id)}, mongoOject);
        response.json(data);
    }
})
//#5 Delete a user
userRoutes.route("/users/:id").delete( async (request , response) => {
    let db = database.getDb()
    let data = await db.collection("users").deleteOne({_id: new ObjectId(request.params.id)});
    response.json(data);
})
//#6 Login a user
userRoutes.route("/users/login").post( async (request , response) => {
    let db = database.getDb()

    const user = await db.collection("users").findOne({email: request.body.email});
    
    if(user){
        const confirmation = await bcrypt.compare(request.body.password, user.password);


        if(confirmation){
            const token = jwt.sign(user,process.env.SECRETKEY,{expiresIn:"1h"})
            response.json({success:true, message:"User logged in successfully",token})
        }else{
            response.json({success:false,message:"Invalid password"})
        }   
    }else{
        response.json({success:false,message:"User not found"})
    }
})

module.exports = userRoutes;