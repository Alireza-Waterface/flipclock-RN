import * as ScreenOrientation from 'expo-screen-orientation';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

export function useScreenOrientation() {
   const [orientation, setOrientation] = useState<ScreenOrientation.Orientation>(
      ScreenOrientation.Orientation.UNKNOWN
   );

   useEffect(() => {
      if (Platform.OS === 'web') return;
      const getOrientation = async () => {
         const currentOrientation = await ScreenOrientation.getOrientationAsync();
         setOrientation(currentOrientation);
      };

      getOrientation();

      const subscription = ScreenOrientation.addOrientationChangeListener((evt) => {
         setOrientation(evt.orientationInfo.orientation);
      });

      return () => {
         ScreenOrientation.removeOrientationChangeListener(subscription);
      };
   }, []);

   return orientation;
}