import { View, Text, Image } from "react-native";
import { styles } from "./styles";
import { Pokemon } from "../../types/Pokemon";

type Props = {
    item: Pokemon;
};

export function ListCard({ item }: Props) {
  return (
        <View style={styles.card}>
            <Image 
                source={{ uri: item.sprites.front_default }} 
                style={styles.image} 
            />

            <View>
                <Text style={styles.name}>{item.name.toUpperCase()}</Text>
                <Text style={styles.type}>
                    Tipos: {item.types.map(t => t.type.name).join(", ")}
                </Text>
            </View>
        </View>
  );
}