const express=require('express')
const { registerUser, loginUser, googleLogin, getUserDetails, updateProfile, getAllUsers } = require('./Controllers/AuthController')
const JWTMiddleware = require('./Middlewares/JWTMiddleware')
const multerConfig = require('./Middlewares/multerMiddleware')
const { addBook, getAllBooks, getLimitedBooks, getSingleBook, buyBook, userBook, getUserBookStatus, getBuyerBook } = require('./Controllers/BookController')
const JWtMiddleware = require('./Middlewares/JWTMiddleware')
const jwtAdminMiddleware = require('./Middlewares/JWTAdminMiddleware')


const router= express.Router()

//user
router.post('/registerUser',registerUser)

router.post('/loginUser',loginUser)

router.post('/googleLogin',googleLogin)

router.get('/getUserDetails',JWTMiddleware,getUserDetails)

router.put('/:id/updateUser',JWtMiddleware,multerConfig.single('proPic'),updateProfile)

router.get('/getAllUsers',jwtAdminMiddleware,getAllUsers)

router.get('/getUserBookStatus',JWtMiddleware,getUserBookStatus)

router.get('/getBuyerBook',JWtMiddleware,getBuyerBook)


//book
router.post('/addBook',JWTMiddleware,multerConfig.array('uploadImages'),addBook)

router.get('/getAllBooks',JWTMiddleware,getAllBooks)
    
router.get('/getLimitedBooks',getLimitedBooks)


router.get('/:id/getSingleBook',JWTMiddleware,getSingleBook)

router.patch('/:id/makepayment',JWTMiddleware,buyBook)

module.exports=router