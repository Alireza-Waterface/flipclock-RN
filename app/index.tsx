import { MiniClock } from '@/components/clock/MiniClock';
import { CountdownSheet } from '@/components/countdown/CountdownSheet';
import { Ionicons } from '@expo/vector-icons';
import { BottomSheetModal, BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { Audio } from 'expo-av';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { ClockContainer } from '../components/clock/ClockContainer';
import { SettingsSheet } from '../components/settings/SettingsSheet';
import { APP_THEMES } from '../constants/appThemes';
import { useCountdownStore } from '../store/useCountdownStore';
import { useSettingsStore } from '../store/useSettingsStore';

export default function HomeScreen() {
   const bottomSheetRef = useRef<BottomSheetModal>(null);
   const countdownSheetRef = useRef<BottomSheetModal>(null);

   const { themeId } = useSettingsStore();
   const { mode, status, stopCountdown, resetCountdown } = useCountdownStore();

   const currentTheme = APP_THEMES.find(t => t.id === themeId) || APP_THEMES[0];

   const opacity = useSharedValue(0);
   const timeoutRef = useRef<ReturnType<typeof setInterval>>(null);

   const [sound, setSound] = useState<Audio.Sound>();

   const handleScreenTap = () => {
      opacity.value = withTiming(1, { duration: 300 });
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
         opacity.value = withTiming(0, { duration: 500 });
      }, 4000);
   };

   const openSettings = useCallback(() => {
      bottomSheetRef.current?.present();
   }, []);

   const animatedButtonStyle = useAnimatedStyle(() => ({
      opacity: opacity.value,
   }));

   async function playSound() {
      try {
         const { sound } = await Audio.Sound.createAsync(require('../assets/sounds/sound.wav'));
         setSound(sound);
         await sound.playAsync();
         console.log('Ding Ding! Time is up!');
      } catch (error) {
         console.log('Error playing sound', error);
      }
   }

   useEffect(() => {
      if (status === 'finished') playSound();
      else sound?.unloadAsync();
   }, [status]);

   const renderFinishControls = () => {
      if (status !== 'finished') return null;
      return (
         <View style={styles.finishOverlay}>
            <Text style={styles.finishText}>زمان تمام شد!</Text>
            <View style={styles.finishButtonsRow}>
               <TouchableOpacity style={[styles.finishBtn, { backgroundColor: '#FF5252' }]} onPress={stopCountdown}>
                  <Text style={styles.btnText}>خروج</Text>
               </TouchableOpacity>
               <TouchableOpacity style={[styles.finishBtn, { backgroundColor: '#4CAF50' }]} onPress={resetCountdown}>
                  <Text style={styles.btnText}>شروع مجدد</Text>
               </TouchableOpacity>
            </View>
         </View>
      );
   };

   return (
      <BottomSheetModalProvider>
         <TouchableWithoutFeedback onPress={handleScreenTap}>
            <LinearGradient
               colors={currentTheme.colors}
               start={{ x: 0, y: 0 }}
               end={{ x: 1, y: 1 }}
               style={styles.container}
            >
               <StatusBar style="light" hidden={false} />

               <ClockContainer />

               {mode === 'countdown' && <MiniClock />}

               {renderFinishControls()}

               <Animated.View style={[styles.settingsButtonContainer, animatedButtonStyle]}>
                  <TouchableOpacity onPress={openSettings} style={styles.settingsButton}>
                     <Ionicons name="settings-sharp" size={24} color="white" />
                  </TouchableOpacity>

                  {mode === 'clock' && (
                     <TouchableOpacity onPress={() => countdownSheetRef.current?.present()} style={styles.floatBtn}>
                        <Ionicons name="timer-outline" size={24} color="white" />
                     </TouchableOpacity>
                  )}

                  {mode === 'countdown' && status !== 'finished' && (
                     <TouchableOpacity onPress={stopCountdown} style={[styles.floatBtn, { backgroundColor: 'rgba(255,80,80,0.3)' }]}>
                        <Ionicons name="close" size={24} color="white" />
                     </TouchableOpacity>
                  )}
               </Animated.View>

               <SettingsSheet bottomSheetRef={bottomSheetRef} />
               <CountdownSheet bottomSheetRef={countdownSheetRef} />
            </LinearGradient>
         </TouchableWithoutFeedback>
      </BottomSheetModalProvider>
   );
}

const styles = StyleSheet.create({
   container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
   },
   settingsButtonContainer: {
      position: 'absolute',
      bottom: 20,
      right: 20,
      zIndex: 100,
      display: 'flex',
      gap: 10,
   },
   settingsButton: {
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      padding: 12,
      borderRadius: 30,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.3)',
   },
   controlsContainer: {
      position: 'absolute',
      bottom: 40,
      right: 30,
      alignItems: 'center',
      gap: 15,
      zIndex: 100,
   },
   floatBtn: {
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      padding: 12,
      borderRadius: 30,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.3)',
   },
   finishOverlay: {
      position: 'absolute',
      alignItems: 'center',
      width: '100%',
      height: '100%',
      top: 0,
      left: 0,
      zIndex: 200,
      backgroundColor: 'rgba(0,0,0,0.8)',
      display: 'flex',
      justifyContent: "center",
      alignContent: 'center',
   },
   finishText: {
      color: '#fff',
      fontSize: 24,
      marginBottom: 20,
      textShadowColor: 'rgba(0,0,0,0.5)',
      textShadowRadius: 10,
   },
   finishButtonsRow: {
      flexDirection: 'row',
      gap: 20,
   },
   finishBtn: {
      paddingVertical: 12,
      paddingHorizontal: 25,
      borderRadius: 25,
   },
   btnText: { color: 'white', fontWeight: 'bold' }
});