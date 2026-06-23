function createcounter()
{   
    let count = 0;
    function increment()
    {
        count++;
        console.log(count);
    }
    return {increment}
}
    
const counter = createcounter();
counter.increment();
counter.increment();
counter.increment();