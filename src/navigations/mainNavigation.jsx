import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";

import PlaceStack from "./PlaceStack";
import ProfileScreen from "../screens/ProfileScreen";

import Ionicons from '@expo/vector-icons/Ionicons';

const Root = createBottomTabNavigator()

export default function MainTabs(){
    return(
        <NavigationContainer>
            <Root.Navigator screenOptions={({route})=>({
                headerShown : false ,
                tabBarActiveTintColor: '#ffffffff',   // สีตอนเลือก
                tabBarInactiveTintColor: '#ffffffff',   // สีตอนยังไม่เลือก
                tabBarIcon:({focused , color , size})=>{
                    let iconname ;
                    if(route.name == 'explorer'){
                        iconname = focused? 'home' : 'home-outline'
                    }else if(route.name == 'profile'){
                        iconname = focused ? 'person' : 'person-outline'
                    }
                return <Ionicons name={iconname} size={focused?size+10 : size} color={'#ffffffff'} />
                }, 
                tabBarStyle:({
                    backgroundColor : "#65906cff" ,
                    color: '#ce1b1bff',
                    borderTopWidth: 0,
                    paddingTop: 5, 
                    elevation: 10,
                })
            })}>
                <Root.Screen name="explorer" component={PlaceStack}/>
                <Root.Screen name="profile" component={ProfileScreen} />
            </Root.Navigator>
        </NavigationContainer>
    )
}