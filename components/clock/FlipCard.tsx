import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
   Easing,
   Extrapolation,
   cancelAnimation,
   interpolate,
   useAnimatedStyle,
   useSharedValue,
   withTiming,
} from 'react-native-reanimated';

interface FlipCardProps {
  number: string | number;
  size?: number;
}

const ANIMATION_DURATION = 600;

const FlipCard: React.FC<FlipCardProps> = ({ number, size = 120 }) => {
   const [previousNumber, setPreviousNumber] = useState(number);

   const previousNumberRef = useRef(number);

   const animatedValue = useSharedValue(0);

   useEffect(() => {
      if (number === previousNumberRef.current) return;

      setPreviousNumber(previousNumberRef.current);

      previousNumberRef.current = number;

      cancelAnimation(animatedValue);
      animatedValue.value = 0;
      animatedValue.value = withTiming(1, {
         duration: ANIMATION_DURATION,
         easing: Easing.out(Easing.quad),
      });

   }, [number, animatedValue]);

   const topFlipStyle = useAnimatedStyle(() => {
      const rotateX = interpolate(
         animatedValue.value,
         [0, 0.5],
         [0, -90],
         Extrapolation.CLAMP
      );
      return {
         transform: [{ perspective: 1000 }, { rotateX: `${rotateX}deg` }],
         opacity: animatedValue.value < 0.5 ? 1 : 0,
      };
   });

   const bottomFlipStyle = useAnimatedStyle(() => {
      const rotateX = interpolate(
         animatedValue.value,
         [0.5, 1],
         [90, 0],
         Extrapolation.CLAMP
      );
      return {
         transform: [{ perspective: 1000 }, { rotateX: `${rotateX}deg` }],
         opacity: animatedValue.value >= 0.5 ? 1 : 0,
      };
   });

   const fontSize = size * 0.8;
   const cardHeight = size / 2;

   return (
      <View style={[styles.container, { width: size * 0.8, height: size }]}>

         <View style={[styles.cardHalf, styles.topHalf, { height: cardHeight }]}>
         <Text style={[styles.number, { fontSize, lineHeight: size, top: 0 }]}>
            {number}
         </Text>
         </View>

         <View style={[styles.cardHalf, styles.bottomHalf, { height: cardHeight, top: cardHeight }]}>
         <Text style={[styles.number, { fontSize, lineHeight: size, top: -cardHeight }]}>
            {previousNumber}
         </Text>
         </View>

         <Animated.View
         style={[
            styles.cardHalf,
            styles.topHalf,
            { height: cardHeight, zIndex: 10 },
            topFlipStyle,
         ]}
         >
         <Text style={[styles.number, { fontSize, lineHeight: size, top: 0 }]}>
            {previousNumber}
         </Text>
         </Animated.View>

         <Animated.View
         style={[
            styles.cardHalf,
            styles.bottomHalf,
            { height: cardHeight, top: cardHeight, zIndex: 10 },
            bottomFlipStyle,
         ]}
         >
         <Text style={[styles.number, { fontSize, lineHeight: size, top: -cardHeight }]}>
            {number}
         </Text>
         </Animated.View>

         <View style={[styles.separator, { top: cardHeight - 1 }]} />
      </View>
   );
};

const styles = StyleSheet.create({
   container: {
      backgroundColor: '#000',
      borderRadius: 8,
   },
   cardHalf: {
      position: 'absolute',
      left: 0,
      right: 0,
      backgroundColor: '#333',
      overflow: 'hidden',
      justifyContent: 'center',
      backfaceVisibility: 'hidden',
   },
   topHalf: {
      top: 0,
      borderTopLeftRadius: 8,
      borderTopRightRadius: 8,
      transformOrigin: 'bottom',
   },
   bottomHalf: {
      borderBottomLeftRadius: 8,
      borderBottomRightRadius: 8,
      transformOrigin: 'top',
   },
   number: {
      color: '#e0e0e0',
      fontWeight: 'bold',
      fontVariant: ['tabular-nums'],
      position: 'absolute',
      width: '100%',
      textAlign: 'center',
   },
   separator: {
      position: 'absolute',
      left: 0,
      right: 0,
      height: 2,
      backgroundColor: 'rgba(0,0,0,0.8)',
      zIndex: 20,
   },
});

export default React.memo(FlipCard);