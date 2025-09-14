import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../Screens/homeScreen";
import GalleryScreen from "../Screens/galeryScreen";

const {Navigator, Screen} = createBottomTabNavigator();

export function BottomTabsRoutes(){
    return(
        <Navigator>
            <Screen name="home" component={HomeScreen} />
            <Screen name="gallery" component={GalleryScreen} />
        </Navigator>
    )
}