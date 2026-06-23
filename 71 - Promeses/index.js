function walkDog()
{
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            const iwalkthedog = false;
            if(iwalkthedog) {
                resolve("I walk the dog!");
            }
            else {
                reject("I dint walk the dog!");
            }
        }, 1500);
    });
}

function cleanKitchen()
{
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("You clean the kitchen");
        }, 2500);
    })
}

function takeOutTrash()
{
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("You take out the Trash");
        }, 500);
    })
}

walkDog().then(value => {console.log(value); return cleanKitchen()})
         .then(value => {console.log(value); return takeOutTrash()})
         .then(value => {console.log(value); return console.log("you finish all the chores")})
         .catch(error => {console.error(error)})