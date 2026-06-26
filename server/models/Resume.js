const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    originalName:{
        type:String
    },

    filePath:{
        type:String
    },

    extractedText:{
        type:String
    },

    skills:[String],

    education:[String],

    experience:[String],

    projects:[String],

    feedback:[String],

    aiFeedback:{
        type:String
    },

    score:{
        type:Number,
        default:0
    }

},{
    timestamps:true
});

module.exports = mongoose.model(
    "Resume",
    resumeSchema
);