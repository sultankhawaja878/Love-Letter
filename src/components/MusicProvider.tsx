import React,{createContext,useCallback,useContext,useEffect,useMemo,useState} from 'react';
import {Pressable,StyleSheet,Text} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {setAudioModeAsync,useAudioPlayer} from 'expo-audio';
import {APP_CONFIG} from '../config';
import {theme} from '../theme';
const KEY='love-letter.music-muted.v1';
type Value={muted:boolean;toggle:()=>void};
const Context=createContext<Value>({muted:false,toggle:()=>undefined});
export function MusicProvider({children}:{children:React.ReactNode}){const source=APP_CONFIG.musicAsset??null;const player=useAudioPlayer(source);const [muted,setMuted]=useState(false);const [loaded,setLoaded]=useState(false);
useEffect(()=>{let alive=true;AsyncStorage.getItem(KEY).then(v=>{if(alive&&v!==null)setMuted(v==='true')}).catch(()=>undefined).finally(()=>{if(alive)setLoaded(true)});return()=>{alive=false}},[]);
useEffect(()=>{if(!APP_CONFIG.flags.musicEnabled||source===null||!loaded)return;let cancelled=false;const start=async()=>{try{await setAudioModeAsync({playsInSilentMode:true,interruptionMode:'mixWithOthers'});if(cancelled)return;player.loop=true;player.volume=muted?0:0.22;if(muted)player.pause();else player.play()}catch{}};void start();return()=>{cancelled=true;try{player.pause()}catch{}}},[player,muted,loaded,source]);
const toggle=useCallback(()=>{const next=!muted;setMuted(next);AsyncStorage.setItem(KEY,String(next)).catch(()=>undefined);try{if(next)player.pause();else if(APP_CONFIG.flags.musicEnabled&&source!==null)player.play();player.volume=next?0:0.22}catch{}},[muted,player,source]);
const value=useMemo(()=>({muted,toggle}),[muted,toggle]);return <Context.Provider value={value}>{children}</Context.Provider>}
export function MusicToggle(){const {muted,toggle}=useContext(Context);if(!APP_CONFIG.flags.musicEnabled||APP_CONFIG.musicAsset===null)return null;return <Pressable onPress={toggle} accessibilityRole="button" accessibilityLabel={muted?'Unmute music':'Mute music'} style={styles.pill}><Text style={styles.icon}>{muted?'♫̸':'♫'}</Text><Text style={styles.label}>{muted?APP_CONFIG.text.unmuteMusic:APP_CONFIG.text.muteMusic}</Text></Pressable>}
const styles=StyleSheet.create({pill:{flexDirection:'row',alignItems:'center',gap:6,paddingHorizontal:12,paddingVertical:8,backgroundColor:'rgba(255,255,255,0.76)',borderRadius:999,borderColor:'rgba(139,30,45,0.12)',borderWidth:1},icon:{color:theme.colors.ink,fontSize:15},label:{color:theme.colors.ink,fontSize:12,fontWeight:'600'}});