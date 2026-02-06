const userController=require('../controllers/userController');
const verifyToken=require('../middlewares/verifyToken');
const isAdmin = require('../middlewares/isAdmin');


const express=require('express');

const router=express.Router();

router.post('/register',userController.userRegister);
router.post('/login',userController.userLogin);

router.get('/all-users',verifyToken,isAdmin,userController.getAllUsers);

module.exports=router;