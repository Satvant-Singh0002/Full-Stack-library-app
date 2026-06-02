const db=require('../utils/db.connection');
const Book = require('../models/bookModel');

const addBook=async(req,res)=>{
    try {
          console.log("Received:", req.body);
         const {book_name}=req.body;
           const issueDate = new Date();

        const dueDate = new Date(
            issueDate.getTime() + (60 * 60 * 1000)
        );

         const book= await Book.create({
         book_name:book_name,
           issueDate,
            dueDate
   })
       console.log("Created:", book.toJSON());
   res.status(200).json({
    message:"book added in database"
   })
    } catch (error) {
        console.log(error);
        res.status(500).send('error while  adding book');
        
    }
  
}
const getBooks= async(req,res)=>{
    try {
      const books=await Book.findAll();
      res.status(200).json(books);

        
    } catch (error) {
        console.log(error);
        res.status(500).send("error while geting books");
        
    }
}
const returnBook = async (req, res) => {

    try {

        const book = await Book.findByPk(req.params.id);

        const returnedOn = new Date();

        let fine = 0;

        if (returnedOn > book.dueDate) {

            const lateHours = Math.ceil(
                (returnedOn - book.dueDate) /
                (1000 * 60 * 60)
            );

            fine = lateHours * 10;
        }

        await book.update({
            returnedOn,
            fine,
            status: 'returned'
        });

        res.status(200).json(book);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
module.exports={
    addBook,
    getBooks,
    returnBook
}