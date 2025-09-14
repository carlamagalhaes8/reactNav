import { StatusBar } from "expo-status-bar";
import React from "react";
import { View, Text } from "react-native";

export default function HomeScreen() {
    return (
        <View style={{ flex: 1, backgroundColor: 'red'}}>
            <Text>Home Screen</Text>
            <StatusBar style="auto" />
        </View>
    )
}