const User=require("../models/User");
const Resume=require("../models/Resume");

exports.dashboard=async(req,res)=>{

const users=
await User.countDocuments();

const resumes=
await Resume.countDocuments();

res.json({

users,
resumes

});

}