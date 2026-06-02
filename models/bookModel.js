const {Sequelize,DataTypes}=require('sequelize');
const db=require('../utils/db.connection');

const bookName = db.define('bookName',{
    book_id:{
        type: DataTypes.INTEGER,
        autoIncrement:true,
        allowNull:false,
        primaryKey:true
     },
    book_name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    issueDate: {
        type: DataTypes.DATE,
        allowNull: false
    },
    dueDate: {
        type: DataTypes.DATE,
        allowNull: false
    },
    returnedOn: {
        type: DataTypes.DATE
    },
    fine: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: 'issued'
    }
});
module.exports=bookName;