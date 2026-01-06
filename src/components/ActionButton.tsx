import { Pressable , Text } from "react-native";
import globalStyle from "../../global_style";

export default function ActionButton({title , onPress}){
    return(
        <Pressable style={globalStyle.button} onPress={onPress}>
            <Text style={globalStyle.buttonText}>{title}</Text>
        </Pressable>
    )
}   