if(process.env.NODE_ENV != "production"){ //used only in development phase
    require('dotenv').config();
}


const express = require("express");
const app = express();
const mongoose = require("mongoose");
const port = 3000;
//const MONGO_URL = "mongodb://127.0.0.1:27017/staylio";
const dbUrl = process.env.ATLAS_DB_URL;
const path = require("path");
const methodOverride = require("method-override"); //convert post req to put
const ejsMate = require("ejs-mate");
const ExpressError = require("./utils/ExpressError");
const session = require("express-session");
const MongoStore = require('connect-mongo');
const flash = require("connect-flash");
const passport = require("passport");
const localStrategy = require("passport-local");
const User = require("./models/user.js");

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

//Mongo DB connection
main().then(()=>{
    console.log("Connected to DB");
})
.catch(err => console.log(err));

async function main() {
    await mongoose.connect(dbUrl);
}


app.engine("ejs", ejsMate);
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname,"public")));


const store = MongoStore.create({
    mongoUrl: dbUrl,
      crypto:{
        secret:process.env.SECRET,
     },
     touchAfter: 24 * 3600,
});


store.on("error",()=>{
    console.log("Error in mongo session store",err);
});

const sessionOptions = {
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true
    },
};

// app.get("/", (req ,res) =>{
//     res.send("Root is working");
// })

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new localStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser()); //to store user info in a session
passport.deserializeUser(User.deserializeUser());

//middleware for flash
app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error= req.flash("error");
    res.locals.currUser = req.user;
    next();
})

app.get("/privacy", (req, res) => {
  res.render("listings/privacy");
});

app.get("/terms", (req, res) => {
  res.render("listings/terms");
});


app.use("/listings",listingRouter);
app.use("/listings/:id/reviews",reviewRouter);
app.use("/",userRouter);


//sample testing
// app.get("/testlisting",async(req,res)=>{
//     let sampleListing = new Listing({
//         title:"My House",
//         description:"A new house near beach",
//         price:2000,
//         location:"kolkata",
//         country:"India"
//     });
//     await sampleListing.save();
//     console.log("Listing saved");
//     res.send("Testing Successful");
// });


//Creaking for random route enter by user
app.all(/.*/,(req, res, next) => {
  next(new ExpressError(404, "Page Not Found"));
});


//middleware
app.use((err,req,res,next)=>{
    const { statusCode = 500, message = "Something went wrong!" } = err;
    res.status(statusCode).render("./listings/error.ejs",{message});
});


app.listen(port,()=>{
    console.log(`Server is listning on port ${port}`);
});