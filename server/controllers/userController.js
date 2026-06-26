const User = require("../models/User");

exports.uploadProfileImage = async (
    req,
    res
) => {

    try {

        const user = await User.findByIdAndUpdate(

            req.user.id,

            {
                profileImage: req.file.path
            },

            { new: true }

        );

        res.json(user);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }

};