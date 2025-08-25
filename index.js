import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth-route.js";
import connectionMongoDB from "./config/db.js";
import cookieParser from "cookie-parser";
import session from "express-session";
import flash from "connect-flash";



dotenv.config({path:'config.env'});


connectionMongoDB();
const app = express();

app.use(express.json());
//Middleware في Express وظيفته قراءة بيانات الفورم (form data)
app.use(express.urlencoded({extended:false}));

app.use(cookieParser(process.env.COOKIE_SECRET))
// التخزين في ال local لاوب مره 
app.use(session({
    secret:process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:false,
    cookie:{
        maxAge:60000*60*24*7 //1week
    }
}))


//وظيفتها تخزين رسائل مؤقتة في الجلسة (session).
// الرسائل دي بتختفي بعد ما تتقرأ مرة واحدة، يعني لو عملت Refresh للصفحة مش هتظهر تاني.
app.use(flash());

app.use(function(req,res,next){
    res.locals.message= req.flash();
    next();
})
app.use(function(req,res,next){
    res.locals.user= req.session.user || null;
    next();
})




app.set('view engine','ejs')
app.use('/',authRoutes);



app.get("/", (req, res) => {
    res.render("numbers",{title:'home page', active:'home'}); // views/numbers.ejs
});




const PORT= process.env.PORT || 3000 ;
app.listen(PORT,() => {
    console.log("iam les the port ");
});

