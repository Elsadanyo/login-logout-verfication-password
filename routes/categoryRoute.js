const express = require('express');
const {getCategories,createCategories, getCategory,uptdateCategories,deleteCategory} =require('../services/categoryServices')
const router =express.Router();

// router.get('/', getCategories)
router.route('/').get(getCategories).post(createCategories);
router.route('/:id').get(getCategory).put(uptdateCategories).delete(deleteCategory);



module.exports = router ;

