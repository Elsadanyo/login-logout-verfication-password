
// produet routes middleware function

export const protectRoute=(req,res,next)=>{
    if(!req.session.user){
        return res.redirect('/login')
    }
    next();
}


//gust routes middleware function 
export const gustRoute=(req,res,next)=>{
    if(req.session.user){
        return res.redirect('/profile')
    }
    next();
}
