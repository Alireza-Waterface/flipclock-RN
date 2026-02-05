import { useScreenOrientation } from '@/hooks/useScreenOrientation';
import * as ScreenOrientation from 'expo-screen-orientation';
import React from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { useTime } from '../../hooks/useTime';
import { useSettingsStore } from '../../store/useSettingsStore';
import FlipCard from './FlipCard';

export const ClockContainer = () => {
   const time = useTime();
   const { width: winW, height: winH } = useWindowDimensions();
   const width = winW || 1000;
   const height = winH || 800;
   const orientation = useScreenOrientation();
   const { is24Hour, showSeconds, textColor } = useSettingsStore();

   const isLandscape =
      orientation === ScreenOrientation.Orientation.LANDSCAPE_LEFT ||
      orientation === ScreenOrientation.Orientation.LANDSCAPE_RIGHT ||
      (width > height)

   const formatTimeUnit = (unit: number): string => {
      return unit.toString().padStart(2, '0');
   };

   let rawHours = time.getHours();
   if (!is24Hour) {
      rawHours = rawHours % 12 || 12;
   }
   const hours = formatTimeUnit(rawHours);
   const minutes = formatTimeUnit(time.getMinutes());
   const seconds = formatTimeUnit(time.getSeconds());

   const portraitBaseSize = width * 0.5;
   const landscapeBaseSize = height * 0.4;

   const baseSize = isLandscape ? landscapeBaseSize : portraitBaseSize;

   const containerStyle = isLandscape
      ? styles.landscapeContainer
      : styles.portraitContainer;

   return (
      <View style={[styles.container, containerStyle]}>
         <View style={styles.unitGroup}>
            <FlipCard number={hours} width={baseSize * 1.2} height={baseSize} textColor={textColor} fontSize={baseSize * 0.75} />
         </View>

         <View style={styles.unitGroup}>
            <FlipCard number={minutes} width={baseSize * 1.2} height={baseSize} textColor={textColor} fontSize={baseSize * 0.75} />
         </View>

         { showSeconds && <View style={[styles.unitGroup, isLandscape && { marginBottom: 0 }]}>
            <FlipCard number={seconds} width={(baseSize * 1.2) / 2} height={baseSize / 2} textColor={textColor} fontSize={(baseSize * 0.75) / 2} />
         </View>
         }
      </View>
   );
};

const styles = StyleSheet.create({
   container: {
      justifyContent: 'center',
      alignItems: 'center',
   },
   portraitContainer: {
      flexDirection: 'column',
      gap: 10,
   },
   landscapeContainer: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: 10,
   },
   unitGroup: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
   },
});