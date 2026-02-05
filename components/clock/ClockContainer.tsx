import { useScreenOrientation } from '@/hooks/useScreenOrientation';
import { useCountdownStore } from '@/store/useCountdownStore';
import * as ScreenOrientation from 'expo-screen-orientation';
import React, { useEffect } from 'react';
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
   const { mode, remainingSeconds, tick, status } = useCountdownStore();

   const isLandscape =
      orientation === ScreenOrientation.Orientation.LANDSCAPE_LEFT ||
      orientation === ScreenOrientation.Orientation.LANDSCAPE_RIGHT ||
      (width > height);

   const portraitBaseSize = width * 0.5;
   const landscapeBaseSize = height * 0.4;

   const baseSize = isLandscape ? landscapeBaseSize : portraitBaseSize;

   const containerStyle = isLandscape
      ? styles.landscapeContainer
      : styles.portraitContainer;

   useEffect(() => {
      let interval: ReturnType<typeof setInterval>;
      if (mode === 'countdown' && status === 'running') {
         interval = setInterval(tick, 1000);
      }
      return () => clearInterval(interval);
   }, [mode, status]);

   let hStr, mStr, sStr;

   if (mode === 'countdown') {
      const h = Math.floor(remainingSeconds / 3600);
      const m = Math.floor((remainingSeconds % 3600) / 60);
      const s = remainingSeconds % 60;

      hStr = h.toString().padStart(2, '0');
      mStr = m.toString().padStart(2, '0');
      sStr = s.toString().padStart(2, '0');
   } else {
      let rawHours = time.getHours();
      if (!is24Hour) rawHours = rawHours % 12 || 12;

      hStr = rawHours.toString().padStart(2, '0');
      mStr = time.getMinutes().toString().padStart(2, '0');
      sStr = time.getSeconds().toString().padStart(2, '0');
   }

   return (
      <View style={[styles.container, containerStyle]}>
         <View style={styles.unitGroup}>
            <FlipCard number={hStr} width={baseSize * 1.2} height={baseSize} textColor={textColor} fontSize={baseSize * 0.75} />
         </View>

         <View style={styles.unitGroup}>
            <FlipCard number={mStr} width={baseSize * 1.2} height={baseSize} textColor={textColor} fontSize={baseSize * 0.75} />
         </View>

         {showSeconds && <View style={[styles.unitGroup, isLandscape && { marginBottom: 0 }]}>
            <FlipCard number={sStr} width={(baseSize * 1.2) / 2} height={baseSize / 2} textColor={textColor} fontSize={(baseSize * 0.75) / 2} />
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