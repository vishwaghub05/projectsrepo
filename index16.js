async function fetchData() {
    try {
        const pokemonID = document.getElementById("pokemonID").value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonID}`);

        if (!response.ok) {
            throw new Error("Couldn't fetch resource");
        }
        console.log(response);
        const data = await response.json();
        const pokemonSprite = data.sprites.front_default;
        const ImgElement = document.getElementById("pokemonSprite");
        ImgElement.src = pokemonSprite;
        ImgElement.style.display = "block";
        console.log(data);
    }
    catch(error){
        console.error(error);
    }

}

fetchData();