import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    button: { 
        backgroundColor: "blue", 
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 50,
        height: 60,
        marginBottom:16,
    },
    container: {
        flex: 1,
        backgroundColor: "white",
        padding: 12,
        justifyContent: "space-between"
    },
    circle: (color) => ({
        backgroundColor: color,
        height: 180,
        width: 180,
        borderRadius: 90
    }),
    infoBox: { 
        marginTop: 20,
        padding: 12,
        borderRadius: 8,
    }
});

export default styles;