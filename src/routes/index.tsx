import { NavigationContainer } from "@react-navigation/native";
// contexto
import { StackRoutes } from "./stackRoutes";

// caixa de contextos
export function Routes() {
    return(
    <NavigationContainer>
        <StackRoutes></StackRoutes>
    </NavigationContainer>
)}