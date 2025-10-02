import type { User } from "../types/User";

const API_URL = 'https://jsonplaceholder.typicode.com/users';

// usamos <User[]> para dizer que a Promise, quando resolvida, retornará um ARRAY de objetos do tipo User.
export async function fetchUsers(): Promise<User[]> {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error('Falha ao buscar usuários');
    }

    // O TypeScript agora confia que este .json() retornará um User[]
    return response.json();
}