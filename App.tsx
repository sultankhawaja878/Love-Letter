import 'react-native-gesture-handler';
import React from 'react';
import { StyleSheet, View, StatusBar } from 'react-native';
import { useFonts } from 'expo-font';
import { DancingScript_400Regular } from '@expo-google-fonts/dancing-script/400Regular';
import { DancingScript_700Bold } from '@expo-google-fonts/dancing-script/700Bold';
import { Caveat_400Regular } from '@expo-google-fonts/caveat/400Regular';
import { Caveat_700Bold } from '@expo-google-fonts/caveat/700Bold';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MusicProvider } from './src/components/MusicProvider';
import type { RootStackParamList } from './src/navigation/types';
import WelcomeScreen from './src/screens/WelcomeScreen';
import QuestionScreen from './src/screens/QuestionScreen';
import RoseIntroScreen from './src/screens/RoseIntroScreen';
import TitleScreen from './src/screens/TitleScreen';
import PoemScreen from './src/screens/PoemScreen';
import PasskeyScreen from './src/screens/PasskeyScreen';
import UnlockedScreen from './src/screens/UnlockedScreen';
import GalleryScreen from './src/screens/GalleryScreen';
import LoveLetterScreen from './src/screens/LoveLetterScreen';
import ClosingScreen from './src/screens/ClosingScreen';
const Stack = createNativeStackNavigator<RootStackParamList>();
export default function App() {
 const [fontsLoaded,fontError]=useFonts({DancingScript_400Regular,DancingScript_700Bold,Caveat_400Regular,Caveat_700Bold});
 if(!fontsLoaded&&!fontError)return <View style={styles.loading}/>;
 return <GestureHandlerRootView style={styles.root}><SafeAreaProvider><MusicProvider><StatusBar barStyle="dark-content" backgroundColor="transparent" translucent/><NavigationContainer><Stack.Navigator initialRouteName="Welcome" screenOptions={{headerShown:false,animation:'fade',gestureEnabled:false,contentStyle:{backgroundColor:'transparent'}}}>
 <Stack.Screen name="Welcome" component={WelcomeScreen}/><Stack.Screen name="Question" component={QuestionScreen}/><Stack.Screen name="RoseIntro" component={RoseIntroScreen}/><Stack.Screen name="Title" component={TitleScreen}/><Stack.Screen name="Poem" component={PoemScreen}/><Stack.Screen name="Passkey" component={PasskeyScreen}/><Stack.Screen name="Unlocked" component={UnlockedScreen}/><Stack.Screen name="Gallery" component={GalleryScreen}/><Stack.Screen name="LoveLetter" component={LoveLetterScreen}/><Stack.Screen name="Closing" component={ClosingScreen}/>
 </Stack.Navigator></NavigationContainer></MusicProvider></SafeAreaProvider></GestureHandlerRootView>;
}
const styles=StyleSheet.create({root:{flex:1},loading:{flex:1,backgroundColor:'#FFF1E9'}});