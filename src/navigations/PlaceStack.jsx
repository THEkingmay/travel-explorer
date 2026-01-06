import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import DetailScreen  from "../screens/DetailScreen";

const Tabs = createNativeStackNavigator()

export default function PlaceStack(){
    return(
        <Tabs.Navigator screenOptions={{
            headerStyle:({
                backgroundColor: "#65906cff" ,
            }),
            headerTintColor: "#fff"
        }} >
            <Tabs.Screen name="home" options={{title:'หน้าแรก'}} component={HomeScreen} />
            <Tabs.Screen name="detail" options={{title:'รายละเอียดสถานที่'}} component={DetailScreen} />
        </Tabs.Navigator> 
    )
}