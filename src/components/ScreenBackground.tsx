import React from 'react';
import {StyleProp,StyleSheet,View,ViewStyle} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {LinearGradient} from 'expo-linear-gradient';
import {MusicToggle} from './MusicProvider';
type Props={children:React.ReactNode;style?:StyleProp<ViewStyle>;showMusicToggle?:boolean};
export function ScreenBackground({children,style,showMusicToggle=true}:Props){return <LinearGradient colors={['#FFF8F0','#FCE9E2','#F8D8D0']} locations={[0,0.58,1]} start={{x:0.05,y:0}} end={{x:0.95,y:1}} style={styles.fill}><SafeAreaView style={styles.fill} edges={['top','right','bottom','left']}><View style={[styles.content,style]}>{children}</View>{showMusicToggle?<View pointerEvents="box-none" style={styles.musicSlot}><MusicToggle/></View>:null}</SafeAreaView></LinearGradient>}
const styles=StyleSheet.create({fill:{flex:1},content:{flex:1},musicSlot:{position:'absolute',top:7,right:18,zIndex:50}});