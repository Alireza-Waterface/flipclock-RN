import { useScreenOrientation } from '@/hooks/useScreenOrientation';
import * as ScreenOrientation from 'expo-screen-orientation';
import React from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { useTime } from '../../hooks/useTime';
import FlipCard from './FlipCard';

export const ClockContainer = () => {
   const time = useTime();
   const { width, height } = useWindowDimensions();
   const orientation = useScreenOrientation();

   const isLandscape =
      orientation === ScreenOrientation.Orientation.LANDSCAPE_LEFT ||
      orientation === ScreenOrientation.Orientation.LANDSCAPE_RIGHT;

   const formatTimeUnit = (unit: number): string => {
      return unit.toString().padStart(2, '0');
   };

   const hours = formatTimeUnit(time.getHours());
   const minutes = formatTimeUnit(time.getMinutes());
   const seconds = formatTimeUnit(time.getSeconds());

   const portraitBaseSize = width * 0.5;
   const landscapeBaseSize = height * 0.4;

   const baseSize = isLandscape ? landscapeBaseSize : portraitBaseSize;
   const secSize = baseSize * 0.5;

   const containerStyle = isLandscape
      ? styles.landscapeContainer
      : styles.portraitContainer;

   return (
      <View style={[styles.container, containerStyle]}>
         <View style={styles.unitGroup}>
            <FlipCard number={hours} size={baseSize} />
         </View>

         <View style={styles.unitGroup}>
            <FlipCard number={minutes} size={baseSize} />
         </View>

         <View style={[styles.unitGroup, isLandscape && { marginBottom: 0 }]}>
            <FlipCard number={seconds} size={secSize} />
         </View>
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
      gap: 30,
   },
   landscapeContainer: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: 30,
   },
   unitGroup: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
   },
});