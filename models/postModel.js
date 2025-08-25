 import mongoose, { Types } from "mongoose";

const postSchema= new mongoose.Schema({
    title: String,
    slug:String,
    content:String,
    image:String,
    createAt:{
        type:Date,
        default: new Date(),
    },
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
})

const Post = mongoose.moudel("Post",postSchema);

export default Post;