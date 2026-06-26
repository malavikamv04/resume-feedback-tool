const extractEducation=(text)=>{

    let education=[];

    const keywords=[
        "B.Tech",
        "B.E",
        "M.Tech",
        "Bachelor",
        "Master",
        "PUC",
        "SSLC",
        "Degree"
    ];

    keywords.forEach(item=>{

        if(text.includes(item))
            education.push(item);

    });

    return education;
};

module.exports = extractEducation;