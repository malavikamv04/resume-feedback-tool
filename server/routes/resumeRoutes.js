const router=require("express").Router();

const multer=require("multer");

const auth=
require("../middleware/authMiddleware");

const {

uploadResume,
getHistory

}=require("../controllers/resumeController");

const storage=multer.diskStorage({

destination:"uploads/",

filename:(req,file,cb)=>{

cb(
null,
Date.now()+"-"+file.originalname
);

}

});

const upload=multer({

storage,

limits:{
fileSize:5*1024*1024
}

});

router.post(
"/upload",
auth,
upload.single("resume"),
uploadResume
);

router.get(
"/history",
auth,
getHistory
);

module.exports=router;