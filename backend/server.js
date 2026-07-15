const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());


// Download route (keep only one)

app.get("/download/:filename",(req,res)=>{

    const filename = decodeURIComponent(req.params.filename);

    const filePath = path.join(__dirname,"uploads/videos",filename);


    res.download(filePath, filename, (err)=>{

        if(err){

            console.log(err);

            res.status(404).send("File not found");

        }

    });

});


// Allow uploaded files to open

app.use("/uploads", express.static("uploads"));



// Storage setup

const storage = multer.diskStorage({

    destination:function(req,file,cb){

        if(file.mimetype.startsWith("video")){

            cb(null,"uploads/videos");

        }
        else{

            cb(null,"uploads/images");

        }

    },


    filename:function(req,file,cb){

        cb(null,Date.now()+"-"+file.originalname);

    }

});


const upload = multer({
    storage:storage
});



// Upload movie

app.post("/upload",

upload.fields([
    {name:"video",maxCount:1},
    {name:"image",maxCount:1}
]),

(req,res)=>{


    let movies=[];


    if(fs.existsSync("data/movies.json")){

        movies=JSON.parse(
            fs.readFileSync("data/movies.json")
        );

    }



    let movie={

        title:req.body.title,

        description:req.body.description,

        category:req.body.category,

        video:req.files.video[0].filename,

        image:req.files.image[0].filename,

        date:new Date()

    };


    movies.push(movie);



    fs.writeFileSync(
        "data/movies.json",
        JSON.stringify(movies,null,2)
    );


    res.json({

        message:"Movie saved successfully"

    });


});



// Get movies

app.get("/movies",(req,res)=>{


    let movies=[];


    if(fs.existsSync("data/movies.json")){

        movies=JSON.parse(
            fs.readFileSync("data/movies.json")
        );

    }


    res.json(movies);


});



// Start server

app.listen(5000,()=>{

    console.log("VKD_MOVIES Server started on port 5000");

});