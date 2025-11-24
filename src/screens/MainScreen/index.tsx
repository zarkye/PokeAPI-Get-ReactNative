import { useEffect, useState } from "react"
import { TouchableOpacity, Image, View, Text, FlatList, ActivityIndicator } from "react-native";
import { styles } from "./styles";
import { Pokemon } from "../../types/Pokemon";
import { ListCard } from "../../components/ListCard";

export function HomeScreen(){
    const [pokemon, setPokemon] = useState<Pokemon[]>([]);
    const [loading, setLoading] = useState(true);
    const limit = "10";
    useEffect(() => {
        async function fetchData() {
                const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=' + limit);
                const data = await response.json();
                const detailedData = await Promise.all(
                    data.results.map(async (item: { url: string | URL | Request; }) => {
                    const res = await fetch(item.url);
                    return await res.json();
                    })
                );
                setPokemon(detailedData);
                setLoading(false);
        }
        fetchData();
    }, []);

    const renderItem = ({ item }: { item: Pokemon }) => (
        <ListCard item={item} />
    );

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <Text>
                    Carregando...
                </Text>
                <ActivityIndicator size="large" />
            </View>
        );
    }


    return (
        <View style={styles.container}>
            <Text style={styles.header}>
                Lista de {limit} Pokemons vindo da PokéAPI
            </Text>
            <FlatList
                data={pokemon}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderItem}
                style={{padding: 10}}
            />
        </View>
    );
}

