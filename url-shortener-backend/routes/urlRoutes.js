const db = require('../db');
const express = require('express');
const router = express.Router();
const Url = require('../models/url')
const {nanoid} = require('nanoid');


router.post("/",async(req,res)=>{
    try{
        const {originalUrl} = req.body;
        if(!originalUrl){
           return res.status(400).json({error:"Original URL is required"});
        }
        let originalUrlExist = await Url.findOne({originalUrl});
        if(originalUrlExist){
            return res.status(200).json({shortUrl: originalUrlExist.shortUrl});
        }

        //Generatinhg new shortenUrl
        const shortenUrlCode = nanoid(9);
        const shortUrl = `http://localhost:5000/url/${shortenUrlCode}`;
        const newUrl = new Url({
            originalUrl,
            shortUrl
        });

        await newUrl.save();
        res.status(201).json({shortUrl:newUrl.shortUrl});
    }
    catch(err){
        if(err.name==="ValidationError"){
            return res.status(400).json({error:"Validation Error", details: err.message});
        }
        else if(err.name === "MongoNetworkError"){
            return res.status(503).json({error: "Service unavailable", message: "Database connection failed. please try again later"});
        }
        res.status(500).json({error:"Internal Server error"});
    }
});

router.get("/:shortenCode",async(req,res)=>{
    try{
        const data = req.params.shortenCode;
        const shortUrl = `http://localhost:5000/url/${data}`;

        const urlData = await Url.findOne({ shortUrl });

        if (!urlData) {
            return res.status(404).json({ message: "Short URL not found" });
        }

        res.redirect(urlData.originalUrl);
    }
    catch(err){
        if(err.name==="ValidationError"){
            return res.status(400).json({error:"Validation Error", details: err.message});
        }
        else if(err.name === "MongoNetworkError"){
            return res.status(503).json({error: "Service unavailable", message: "Database connection failed. please try again later"});
        }
        res.status(500).json({error:"Internal Server error"});
    }
});

module.exports = router;