// This file contains the type definitions for the navigation props used in the app. It defines the types for the stack navigator and the tab navigator, as well as the props for each screen in the app.
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { PokemonDetail } from "../api/pokemon";

export type RootStackParamList = {
    Home: undefined;
    PokemonList: undefined;
    PokemonDetail: {
        pokemon: PokemonDetail;
    };
};

export type HomeScreenNavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    "Home"
>;

export type PokemonDetailScreenNavigationProp = NativeStackNavigationProp<
    RootStackParamList,
    "PokemonDetail"
>;
