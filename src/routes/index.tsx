import { NavigationContainer } from "@react-navigation/native";
// contexto
import { StackRoutes } from "./stackRoutes";
import {BottomTabsRoutes} from "./bottom-tabs.routes";

// caixa de contextos
export function Routes() {
    return(
    <NavigationContainer>
        <StackRoutes></StackRoutes>
    </NavigationContainer>
)}