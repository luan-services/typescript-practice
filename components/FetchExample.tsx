import { useEffect, useState } from 'react'

// interface que define o resultado do fetch
export interface Pokemon {
    abilities: Array<any>[];
    base_experience: number;
    forms: Array<any>[];
    game_indices: Array<any>[];
    height: number;
    held_items: Array<any>[];
    id: number;
    is_default: boolean;
    location_area_encounters: string;
    moves: Array<any>[];
    name: string;
    order: number;
    past_types: any[];
    species: any;
    sprites: any;
    stats: Array<any>[];
    types: Array<any>[];
    weight: number;
}


export const FetchExample = () => {

	const [isLoading, setIsLoading] = useState<boolean>(true) // é preciso definir o tipo do state
	const [error, setError] = useState<string | null>(null) // é preciso deifinir o tipo do state
    const [searchResults, setSearchResults] = useState<Pokemon | []>([]) // é preciso definir o tipo do state (como ele serve p guardar a resposta, vai ser o mesmo)



	useEffect(() => {
		const handleSearchDitto = async (): Promise<void>  => {
			setIsLoading(true);
			setError(null);
			setSearchResults([]);

			const url = "https://pokeapi.co/api/v2/pokemon/ditto"

			try {
				const response = await fetch(url);

				if (!response.ok) {
					const errorData = await response.json();
					throw new Error(errorData.message || 'Falha ao buscar dados.');
				}
				const data:Pokemon = await response.json(); // define o tipo da resposta
				
				if (!response.ok) {
					setError('Nenhum resultado encontrado para essa busca.');
				}
				setSearchResults(data);

			} catch (err) {
				if (err instanceof Error) { // em typescript é preciso saber o type do erro, usa-se err instanceof Error
					setError(err.message);
				} else {
					setError('Ocorreu um erro desconhecido.');
				}
				console.error(err);
			} finally {
				setIsLoading(false);
			}
		};
		
		handleSearchDitto();
	}, [])

	return (
		<div>
			{<pre>{JSON.stringify(searchResults, null, 2)}</pre>}
		</div>
	)
}
