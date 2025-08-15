import express from 'express';
import {gettransactionsbyuserid,deleteuserbuid,getsummarybyuserid,createtransaction} from "../controllers/transactionsController.js"


const router=express.Router();


router.get('/:userid' , gettransactionsbyuserid );

router.delete('/:id' , deleteuserbuid );


router.get('/summary/:userid', getsummarybyuserid );

// Create a new transaction
router.post('/', createtransaction );

export default router;
