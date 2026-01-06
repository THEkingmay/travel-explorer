import { StyleSheet } from "react-native";

const globalStyle= StyleSheet.create({
    container : {
        flex: 1 ,
        justifyContent : 'center',
        alignItems : 'center' , 
        backgroundColor: "#dcefcdff"
    } ,
     button: {
        backgroundColor: "#65906cff", 
        paddingVertical: 14,
        paddingHorizontal: 28,
        borderRadius: 30,
        alignItems: "center",
        justifyContent: "center",
        elevation: 6,
    },

    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "bold",
        letterSpacing: 0.5,
    },
})

export default globalStyle