import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        padding: 5,
        marginVertical: 6,
        borderRadius: 15,
        gap: 15,
        alignItems: 'center',
    },
    image: {
        width: 50,
        height: 50,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    type: {
        fontSize: 14,
        color: '#646464ff',
    },
})