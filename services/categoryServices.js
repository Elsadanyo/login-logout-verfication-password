  const CategoryModel= require("../models/categoryModel");
  const slugify = require('slugify')
  const asyncHandler = require('express-async-handler');
const categoryModel = require("../models/categoryModel");

// get list of category 

    exports.getCategories = asyncHandler(async(req,res)=>{
   //  console.log(req.body);
  const page= req.query.page *1 || 1;
  const limit = req.query.limit *1 || 4; 
  const skip = (page -1) *limit ;
   const categories= await categoryModel.find({}).skip(skip).limit(limit);
   res.status(201).json({results:categories.length,page, data:categories});
   // res.send();
    });

// get specific category by id 

    exports.getCategory= asyncHandler(async(req,res)=>{
      // const id = req.params.id;
      const {id}= req.params;
      const category = await categoryModel.findById(id);
      if (!category){
        res.status(404).json({msg:'no category for this id '})
      }
      res.status(200).json({data: category})
    })






//@ dec    => create category
//@ route  => post / api/v1/category
//@ acces  => privte   

    exports.createCategories =asyncHandler(async (req,res)=>{
       const name= req.body.name;
       const category = await CategoryModel.create({name, slug: slugify(name)})
      res.status(201).json({data:category})
   
   
   });


// update specific category 


    exports.uptdateCategories =asyncHandler(async (req,res)=>{
      const {id} = req.params;
      const {name}= req.body;
      const category = await CategoryModel.findByIdAndUpdate(
        {_id: id},
        {name, slug: slugify(name)},
        {new: true}
    );
      if (!category){
        res.status(404).json({msg:'no category for this id '})
      }
      res.status(200).json({data: category})
   
   });


   exports.deleteCategory= asyncHandler(async(req,res)=>{
    const {id} = req.params;
    // const {name} =req.body;
    
    const category = await CategoryModel.findByIdAndDelete(id);
      if (!category){
        res.status(404).json({msg:'no category for this id '})
      }
      res.status(200).send()
   
   });


















   //  exports.createCategories = (req,res)=>{
   //     const name= req.body.name;
   //    CategoryModel.create({name, slug: slugify(name)})
   //    .then((category)=> res.status(201).json({data:category}))
   //    .catch((err)=> res.status(400).send(err));
   
   
   // };



   //  const newCategory= new CategoryModel({name});
   //  newCategory.save()
   //  .then((doc)=>{
   //     res.json(doc);
   //  }).catch((err)=>{
   //     res.json(err);
   //  });
   // };