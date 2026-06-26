const generateFeedback=(skills,text)=>{

    let feedback=[];

    // Missing important skills

    if(!skills.includes("Git"))
        feedback.push(
            "Add Git skills."
        );

    if(!skills.includes("GitHub"))
        feedback.push(
            "Mention GitHub profile."
        );

    if(!skills.includes("MongoDB"))
        feedback.push(
            "Consider adding MongoDB."
        );

    // Length

    if(text.length < 1500)
        feedback.push(
            "Resume appears short. Add more project details."
        );

    // Projects

    if(
        !text.toLowerCase().includes("project")
    ){

        feedback.push(
            "Include project section."
        );
    }

    // Certifications

    if(
        !text.toLowerCase()
        .includes("certificate")
    ){

        feedback.push(
            "Add certifications section."
        );
    }

    return feedback;
};

module.exports = generateFeedback;