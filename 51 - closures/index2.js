function creategame()
{
    let score = 0;

    function increaseScore(points)
    {
        score += points;
        console.log(`+${points} pts`);
    }
    
    function decrease(points)
    {
        score -= points;
        console.log(`-${points} pts`);
    }
    
    function getscore()
    {
        return score;
    }
    
    return {increaseScore, decrease, getscore}
}
const game = creategame();
game.increaseScore(5);
game.increaseScore(4);
console.log(game.getscore());