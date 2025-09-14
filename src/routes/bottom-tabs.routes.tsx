import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../Screens/homeScreen";
import GalleryScreen from "../Screens/galeryScreen";

const Tab = createBottomTabNavigator();

export function BottomTabsRoutes(){
    return(
        <Tab.Navigator>
            <Tab.Screen name="home" component={HomeScreen} />
            <Tab.Screen name="gallery" component={GalleryScreen} />
        </Tab.Navigator>
    )
}