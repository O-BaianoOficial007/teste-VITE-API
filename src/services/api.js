const API_URL = "https://pokeapi.co/api/v2"

export async function getPokemonList(limit = 50, offset = 0){
    const response = await fetch(
        `${API_URL}/pokemon?limit=${limit}&offset=${offset}`
    );

    if (!response.ok) {
        throw new Error("Erro ao buscar lista de Pokémon");
    }

    const data = await response.json();

    return data
}

export async function gtPokemonDetails(url){
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Erro ao buscar detalhes do Pokémon");
    }

    const data = await response.json();

    return data
}
