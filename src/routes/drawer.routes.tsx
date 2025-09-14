import { createDrawerNavigator } from "@react-navigation/drawer";

import HomeScreen from "../Screens/homeScreen";
import GalleryScreen from "../Screens/galeryScreen";

const { Screen, Navigator } = createDrawerNavigator();

export function DrawerRoutes() {
    return(
        <Navigator>
            <Screen
                name="home"
                component={HomeScreen}
            />
            <Screen
                name="gallery"
                component={GalleryScreen}
            />
        </Navigator>
    )
}

