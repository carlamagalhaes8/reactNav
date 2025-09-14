import { createStackNavigator } from "@react-navigation/stack";

const { Screen, Navigator } = createStackNavigator();

import HomeScreen from "../Screens/homeScreen";
import GalleryScreen from "../Screens/galeryScreen";

export function StackRoutes() {
    return(
        <Navigator>
            <Screen>
                name="Home"
                component={HomeScreen}
            </Screen>
            <Screen>
                name="Gallery"
                component={GalleryScreen}
            </Screen>
        </Navigator>

    )
}