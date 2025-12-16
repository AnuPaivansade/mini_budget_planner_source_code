import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: "#fff",
        flex: 1
    },

    header: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 24,
    },

    subheader: {
        fontSize: 17,
        fontWeight: 500,
        color: "#555",  
        marginBottom: 14,
    },

    button: {
        flex: 1,
        marginHorizontal: 8,
    },

    categoryCard: {
        marginBottom: 16
    },

    safeArea: {
        flex: 1,
    },

    buttonsContainer: {
        marginTop: 24,
        flexDirection: "row",
        justifyContent: "space-between",
    },

    input: {
        marginTop: 10,
    },

    categoryHeader: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#222",
    }
});