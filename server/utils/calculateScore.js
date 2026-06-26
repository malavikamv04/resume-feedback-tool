const calculateScore=(skills,feedback)=>{

    let score=100;

    score -= feedback.length * 5;

    if(skills.length < 5)
        score -= 15;

    if(score < 0)
        score = 0;

    return score;
};

module.exports = calculateScore;