const fs = require("fs");
const pdf = require("pdf-parse");
const mammoth = require("mammoth");

const parseResume = async(filePath)=>{

    let text = "";

    try{

        // PDF

        if(filePath.endsWith(".pdf")){

            const dataBuffer = fs.readFileSync(filePath);

            const data = await pdf(dataBuffer);

            text = data.text;
        }

        // DOCX

        else if(filePath.endsWith(".docx")){

            const result =
                await mammoth.extractRawText({
                    path:filePath
                });

            text = result.value;
        }

        // DOC

        else if(filePath.endsWith(".doc")){

            text = "DOC parsing currently unsupported";
        }

        return text;

    }catch(error){

        console.log(error);

        return "";
    }

};

module.exports = parseResume;