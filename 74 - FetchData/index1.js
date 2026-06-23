async function fetchData()
{
    try
    {
        const pokemonName = document.getElementById("pokemonname").value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

        if(!response.ok)
        {
            throw new Error("Could not fetch resource")
        }

        const data = await response.json();
        const pokemonSprit = data.sprites.front_default;
        const imgElement = document.getElementById("pokemonSprit")

        imgElement.src = pokemonSprit
        imgElement.style.display = "block";
    }
    catch(error) 
    {
        console.error(error)
    }
}

