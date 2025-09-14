import { createStackNavigator } from "@react-navigation/stack";

const { Screen, Navigator } = createStackNavigator();

import HomeScreen from "../Screens/homeScreen";
import GalleryScreen from "../Screens/galeryScreen";

export function StackRoutes() {
    return(
        <Navigator>
            <Screen
                name="Home"
                component={HomeScreen}
                options={{ 
                    title: 'Main menu', 
                    headerTintColor:'blue' 
                }}
            ></Screen>
            <Screen
                name="Gallery"
                component={GalleryScreen}
                options={{
                    title: 'Gallery',
                    headerTintColor: 'blue'
                }}
            ></Screen>
        </Navigator>

    )
}