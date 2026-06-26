const skillSet=[

"Java",
"Python",
"C",
"C++",
"JavaScript",
"React",
"Node.js",
"Express",
"MongoDB",
"MySQL",
"HTML",
"CSS",
"Bootstrap",
"Tailwind",
"Git",
"GitHub",
"AWS",
"Docker",
"Kubernetes",
"REST API",
"Machine Learning",
"Data Structures",
"SQL"

];

const extractSkills=(text)=>{

    let foundSkills=[];

    skillSet.forEach(skill=>{

        if(
            text.toLowerCase()
            .includes(skill.toLowerCase())
        ){

            foundSkills.push(skill);
        }

    });

    return foundSkills;
};

module.exports = extractSkills;