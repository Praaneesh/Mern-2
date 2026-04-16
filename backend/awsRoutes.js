const express = require("express");
const ObjectId = require("mongodb").ObjectId;
const database = require("./connect");
const jwt = require('jsonwebtoken');
const { S3Client, PutObjectCommand, GetObjectCommand ,DeleteObjectCommand} = require("@aws-sdk/client-s3");
require('dotenv').config({ path: './config.env' });
const multer = require("multer");
const upload = multer();

let awsRoutes = express.Router();

const s3Bucket = "prawns-01"

const s3Client = new S3Client({
    region: "ap-southeast-2",
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY,
        secretAccessKey: process.env.AWS_SECERT_KEY
    }
})

//#1 Get a single post
awsRoutes.route("/images/:id").get(verifyToken,async (request , response) => {
    const id = request.params.id
    const bucketparams = {
        Bucket: s3Bucket,
        Key: id,
    }

    const data = await s3Client.send(new GetObjectCommand(bucketparams))

    const contentType = data.ContentType
    const srcString = await data.Body.transformToString('base64')
    const imgSource = `data:${contentType};base64,${srcString}`
    response.json(imgSource)
})
//#2 Create a new post
awsRoutes.route("/images").post(verifyToken, upload.any(), async (request , response) => {
    const file = request.files[0]
    const bucketparams = {
        Bucket: s3Bucket,
        Key: file.originalname,
        Body: file.buffer
    }

    const data = await s3Client.send(new PutObjectCommand(bucketparams))

    response.json(data)
})

function verifyToken(request,response,next){
    const authHeaders = request.headers['authorization']
    const token = authHeaders && authHeaders.split(' ')[1]

    if(!token){
        return response.status(401).json({message:"Authentication token missing"})
    }

    jwt.verify(token,process.env.SECRETKEY,(error,user) => {
        if(error){
            return response.status(403).json({message:"Invalid token"})
        }

        request.user = user
        next()
    })
}
module.exports = awsRoutes;