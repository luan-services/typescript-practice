// src/components/UserList.tsx
import { useState, useEffect } from 'react';
import type { User } from "../src/types/User"
import { fetchUsers } from "../src/services/userApi"

export function UserList() {
    // o estado pode ser User[], um erro ou estar carregando (nulo inicialmente)
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadUsers() {
            try {
                const data = await fetchUsers();
                setUsers(data);
            } catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        }

        loadUsers();
    }, []); // array vazio para executar apenas uma vez

    if (loading) {
        return <div>Carregando...</div>;
    }

    if (error) {
        return <div>Erro: {error}</div>;
    }

    return (
        <div>
            <h1>Lista de Usuários</h1>
            <ul>
                {/*
                  O TypeScript sabe que `user` é do tipo `User`,
                  então ele autocompleta `user.name`, `user.email`, etc.
                  Se você tentar `user.idade`, ele dará um erro!
                */}
                {users.map(user => (
                    <li key={user.id}>
                        <strong>{user.name}</strong> ({user.email})
                    </li>
                ))}
            </ul>
        </div>
    );
}