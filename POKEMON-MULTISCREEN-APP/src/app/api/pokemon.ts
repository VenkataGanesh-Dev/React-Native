export interface PokemonRef {
    name: string;
    url: string;
}

export interface PokemonListResponse {
    count: number;
    next: string | null;
    previous: string | null;
    results: PokemonRef[];
}

export interface PokemonTypeEntry {
    slot: number;
    type: {
        name: string;
        url: string;
    };
}

export interface PokemonStat {
    base_stat: number;
    stat: {
        name: string;
    };
}

export interface PokemonDetail {
    id: number;
    name: string;
    types: PokemonTypeEntry[];
    stats: PokemonStat[];
    sprites: {
        front_default: string;
        other: {
            "official-artwork": {
                front_default: string;
            };
        };
    };
    weight: number;
    height: number;
    abilities: {
        ability: {
            name: string;
        };
    }[];
}

const BASE_URL = "https://pokeapi.co/api/v2";

export const getPokemonList = async (
    limit: number = 20,
    offset: number = 0,
): Promise<PokemonListResponse> => {
    const response = await fetch(
        `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`,
    );

    if (!response.ok) {
        throw new Error("Failed to fetch pokemon list");
    }

    return response.json();
};

export const getPokemonDetail = async (
    nameOrId: string | number,
): Promise<PokemonDetail> => {
    const response = await fetch(`${BASE_URL}/pokemon/${nameOrId}`);

    if (!response.ok) {
        throw new Error("Failed to fetch pokemon details");
    }

    return response.json();
};

export const getPokemonByType = async (type: string): Promise<PokemonRef[]> => {
    const response = await fetch(`${BASE_URL}/type/${type}`);

    if (!response.ok) {
        throw new Error(`Failed to fetch type: ${type}`);
    }

    const data = await response.json();

    return data.pokemon.map((item: any) => item.pokemon);
};

{
    /* ---> getPokemonList Function
        =======================
        - Purpose : Fetches a list of Pokémon from an API and returns the data.
        - Importance : 9/10 (Very important for interviews and projects).

    ---> export const getPokemonList = async (
        ======================================
        - export         : Allows us to import and use the function in other files.
        - const          : Declares a variable that stores the function.
        - getPokemonList : Custom function name given by us.
        - async          : Declares an asynchronous function.
        - An async function always returns a Promise.
        - async allows us to use await inside the function.

    ---> Promise
        =======
        - A JavaScript object that represents the eventual result of an operation.
        - Pending   : Waiting for the result.
        - Fulfilled : Operation completed successfully.
        - Rejected  : Operation failed.

    ---> limit: number = 20
        ==================
        - limit  : Number of Pokémon we want to fetch.
        - number : Specifies the TypeScript data type.
        - 20     : Default value if no argument is passed.

    ---> offset: number = 0
        =================
        - offset : Number of Pokémon we want to skip.
        - number : Specifies the TypeScript data type.
        - 0      : Default value (skip zero Pokémon).

    ---> Pagination
        ==========
        - Fetching data in smaller portions instead of fetching everything at once.
        - getPokemonList()       : Fetches Pokémon 1–20.
        - getPokemonList(20, 0)  : Fetches Pokémon 1–20.
        - getPokemonList(20, 20) : Fetches Pokémon 21–40.
        - getPokemonList(20, 40) : Fetches Pokémon 41–60.

    ---> Promise<PokemonListResponse>
        ============================
        - Colon (:)           : Specifies the function's return type in TypeScript.
        - Promise             : Represents the eventual result of the async function.
        - PokemonListResponse : Custom TypeScript type defining the expected data.
        - The Promise resolves to PokemonListResponse data if successful.

    ---> const response = await fetch()
        ===============================
        - fetch()  : Built-in function used to make HTTP requests to an API.
        - fetch() always returns a Promise.
        - await    : Waits for the Promise to settle without blocking the entire app.
        - response : Stores the Response object received from the server on success.

    ---> API URL
        =======
        `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`

        - BASE_URL  : Stores the base address of the API.
        - /pokemon  : API endpoint used to fetch Pokémon.
        - ?         : Starts the query parameters.
        - ${limit}  : Dynamically inserts the limit value.
        - &         : Separates multiple query parameters.
        - ${offset} : Dynamically inserts the offset value.
        - Backticks : Used to create template literals.

        Example:
        https://pokeapi.co/api/v2/pokemon?limit=20&offset=0

    ---> if (!response.ok)
        =================
        - response.ok : Checks whether the HTTP status is between 200 and 299.
        - true        : Successful HTTP response.
        - false       : Unsuccessful HTTP response.
        - !           : Logical NOT operator (reverses the boolean value).
        - fetch() does not automatically reject for HTTP errors like 404 or 500.
        - We use this condition to handle unsuccessful HTTP responses.

    ---> throw new Error("Failed to fetch pokemon list");
        =================================================
        - new Error() : Creates an error object with a custom message.
        - throw       : Stops normal function execution and throws the error.
        - The async function's Promise becomes rejected.

    ---> return response.json();
        =======================
        - response.json() : Reads and converts JSON response data into JavaScript data.
        - response.json() returns a Promise.
        - return          : Makes the async function return the eventual parsed data.

    ---> Function Call
        =============
        const data = await getPokemonList(20, 0);

        - getPokemonList(20, 0) : Calls the async function.
        - await                 : Waits for the returned Promise to settle.
        - data                  : Stores the parsed Pokémon data on success.

    ---> Important Points to Remember
        ============================
        - async           : An async function always returns a Promise.
        - fetch()         : Sends an API request and returns a Promise.
        - await           : Waits for a Promise and gives its resolved value on success.
        - response.ok     : Checks whether the HTTP response is successful.
        - response.json() : Parses JSON data and returns a Promise.
        - limit           : How many items to fetch.
        - offset          : How many items to skip.
        - Practise writing API-fetching functions independently.
*/
}
