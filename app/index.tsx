import { Ionicons } from '@expo/vector-icons';
import { BottomSheetModal, BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useCallback, useRef } from 'react';
import { StyleSheet, TouchableOpacity, TouchableWithoutFeedback } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { ClockContainer } from '../components/clock/ClockContainer';
import { SettingsSheet } from '../components/settings/SettingsSheet';
import { APP_THEMES } from '../constants/appThemes';
import { useSettingsStore } from '../store/useSettingsStore';

export default function HomeScreen() {
   const bottomSheetRef = useRef<BottomSheetModal>(null);

   const { themeId } = useSettingsStore();
   const currentTheme = APP_THEMES.find(t => t.id === themeId) || APP_THEMES[0];

   const opacity = useSharedValue(0);
   const timeoutRef = useRef<NodeJS.Timeout>(null);

   const handleScreenTap = () => {
      opacity.value = withTiming(1, { duration: 300 });

      if (timeoutRef.current) clearTimeout(timeoutRef.current);

      timeoutRef.current = setTimeout(() => {
         opacity.value = withTiming(0, { duration: 500 });
      }, 3000);
   };

   const openSettings = useCallback(() => {
      bottomSheetRef.current?.present();
   }, []);

   const animatedButtonStyle = useAnimatedStyle(() => ({
      opacity: opacity.value,
   }));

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

            <Animated.View style={[styles.settingsButtonContainer, animatedButtonStyle]}>
               <TouchableOpacity onPress={openSettings} style={styles.settingsButton}>
               <Ionicons name="settings-sharp" size={24} color="white" />
               </TouchableOpacity>
            </Animated.View>

            <SettingsSheet bottomSheetRef={bottomSheetRef} />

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
   },
   settingsButton: {
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      padding: 12,
      borderRadius: 30,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.3)',
   },
});