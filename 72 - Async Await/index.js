async function walkdog() 
{
    return new Promise((resolve, reject) => {
        
        setTimeout(() => {
            const walkedDog = true;
            if(walkedDog) {
                resolve("You Walk the dog!");
            }
            else {
                reject("You dint walk the dog!");
            }

        }, 1500)
    })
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

async function Dochores()
{
    const WalkDogResult = await walkdog();
    console.log(WalkDogResult);

    const cleanKitchenResult = await cleanKitchen();
    console.log(cleanKitchenResult);

    const takeOutTrashResult = await takeOutTrash();
    console.log(takeOutTrashResult);
}

Dochores()