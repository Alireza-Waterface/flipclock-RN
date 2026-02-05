import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { useTime } from '../../hooks/useTime';

export const MiniClock = () => {
   const time = useTime();

   const formattedTime = time.toLocaleTimeString('en-US', {
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
   });

   return <Text style={styles.text}>{formattedTime}</Text>;
};

const styles = StyleSheet.create({
   text: {
      color: 'rgba(255,255,255,0.6)',
      fontSize: 16,
      fontFamily: 'JB-Mono',
      position: 'absolute',
      bottom: 30,
      left: 30,
   },
});