 const express = require('express')
 const {createProduct, getProductById, updateProduct, deleteProduct, getAllProducts} = require('../controllers/productControllers')


 const router = express.Router();

 //create
 router.post('/', createProduct)

// //get product by id
 router.get('/:id', getProductById)

// //update
 router.put('/:id', updateProduct)

// //delete
 router.delete('/:id', deleteProduct)

// //get all produc
router.get('/', getAllProducts)



 module.exports = router;
