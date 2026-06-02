const express = require('express');
const router = express.Router();

const bookController=require('../Controllers/bookController');
router.post('/add-book',bookController.addBook);
router.get('/getBooks',bookController.getBooks);
// Return Book Route
router.put('/return/:id', bookController.returnBook);
module.exports=router;