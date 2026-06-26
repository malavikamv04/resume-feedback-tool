const { GoogleGenerativeAI } =
require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
);

const generateAIFeedback = async(text)=>{

    try{

        const model = genAI.getGenerativeModel({
            model:"gemini-1.5-flash"
        });

        const prompt = `

        Analyze this resume and provide:

        1. ATS Score out of 100
        2. Missing skills
        3. Improvement suggestions
        4. Formatting suggestions
        5. Overall feedback

        Resume:

        ${text}

        `;

        const result =
            await model.generateContent(prompt);

        return result.response.text();

    }catch(error){

        console.log(error);

        return "Unable to generate AI feedback";
    }

};

module.exports = generateAIFeedback;