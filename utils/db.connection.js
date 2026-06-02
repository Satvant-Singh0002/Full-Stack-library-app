const {Sequelize}=require('sequelize');

const sequelize = new Sequelize('library','root','sat2002',{
    host:'localhost',
    dialect:'mysql'
});

(async()=>{
    try {
        await  sequelize.authenticate();
        console.log("connection established with database successfully");
        
    } catch (error) {
        console.log(error);
        console.log("unable to established connection with database");
        
    }
})();
module.exports=sequelize;
