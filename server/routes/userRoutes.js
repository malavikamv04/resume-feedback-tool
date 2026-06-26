const router = require("express").Router();

const multer = require("multer");

const auth =
require("../middleware/authMiddleware");

const {
uploadProfileImage
} = require("../controllers/userController");

const storage = multer.diskStorage({

    destination:"uploads/",

    filename:(req,file,cb)=>{

        cb(
            null,
            Date.now()+"-"+file.originalname
        );

    }

});

const upload = multer({storage});

router.post(

    "/upload-profile",

    auth,

    upload.single("image"),

    uploadProfileImage

);

module.exports = router;