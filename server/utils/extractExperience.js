const extractExperience=(text)=>{

    let experience=[];

    const keywords=[
        "Internship",
        "Intern",
        "Experience",
        "Software Engineer",
        "Developer",
        "Project"
    ];

    keywords.forEach(item=>{

        if(text.includes(item))
            experience.push(item);

    });

    return experience;
};

module.exports = extractExperience;