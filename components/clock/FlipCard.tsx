import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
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
  height?: number;
  width?: number;
  fontSize?: number;
}

const ANIMATION_DURATION = 600;

const FlipCard: React.FC<FlipCardProps> = ({
   number,
   size = 120,
   width,
   height,
   fontSize
}) => {
   const cardWidth = width || size * 1.2;
   const cardHeight = height || size;
   const cardFontSize = fontSize || size * 0.8;
   const halfHeight = cardHeight / 2;

   const animatedValue = useSharedValue(0);

   const [displayPrev, setDisplayPrev] = useState(number);
   const [displayNext, setDisplayNext] = useState(number);

   useEffect(() => {
      if (number !== displayNext) {
         setDisplayPrev(displayNext);
         setDisplayNext(number);

         cancelAnimation(animatedValue);
         animatedValue.value = 0;
         animatedValue.value = withTiming(1, {
            duration: ANIMATION_DURATION,
            easing: Easing.inOut(Easing.cubic),
         });
      }
   }, [number, animatedValue, displayNext]);

   const topFlipStyle = useAnimatedStyle(() => {
      const rotateX = interpolate(animatedValue.value, [0, 0.5], [0, -90], Extrapolation.CLAMP);
      return {
         transform: [{ perspective: 1200 }, { rotateX: `${rotateX}deg` }],
         opacity: animatedValue.value < 0.5 ? 1 : 0,
      };
   });

   const bottomFlipStyle = useAnimatedStyle(() => {
      const rotateX = interpolate(animatedValue.value, [0.5, 1], [90, 0], Extrapolation.CLAMP);
      return {
         transform: [{ perspective: 1200 }, { rotateX: `${rotateX}deg` }],
         opacity: animatedValue.value >= 0.5 ? 1 : 0,
      };
   });

   const CardHalf = ({ num, type }: { num: string | number, type: 'top' | 'bottom' }) => {
      const isTop = type === 'top';
      return (
         <LinearGradient
         colors={isTop
            ? ['rgba(60,60,65,1)', 'rgba(30,30,35,1)']
            : ['rgba(30,30,35,1)', 'rgba(20,20,25,1)']
         }
         style={{ flex: 1, width: '100%', height: '100%' }}
         >
         <Text style={[
            styles.number,
            {
               fontSize: cardFontSize,
               lineHeight: cardHeight,
               top: isTop ? 0 : -halfHeight,
               textShadowColor: 'rgba(0,0,0,0.5)',
               textShadowOffset: { width: 0, height: 2 },
               textShadowRadius: 4
            }
         ]}>
            {num}
         </Text>

         {isTop && <View style={styles.shineHighlight} />}
         </LinearGradient>
      );
   };

   return (
      <View style={[styles.container, { width: cardWidth, height: cardHeight }]}>
         <View style={[styles.cardHalf, styles.topHalf, { height: halfHeight }]}>
         <CardHalf num={displayNext} type="top" />
         </View>

         <View style={[styles.cardHalf, styles.bottomHalf, { height: halfHeight, top: halfHeight }]}>
         <CardHalf num={displayPrev} type="bottom" />
         </View>

         <Animated.View
         style={[styles.cardHalf, styles.topHalf, { height: halfHeight, zIndex: 10 }, topFlipStyle]}
         >
         <CardHalf num={displayPrev} type="top" />
         </Animated.View>

         <Animated.View
         style={[styles.cardHalf, styles.bottomHalf, { height: halfHeight, top: halfHeight, zIndex: 10 }, bottomFlipStyle]}
         >
         <CardHalf num={displayNext} type="bottom" />
         </Animated.View>

         <View style={[styles.separator, { top: halfHeight - 1 }]} />
      </View>
   );
};

const styles = StyleSheet.create({
   container: {
      backgroundColor: 'transparent',
      borderRadius: 12,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.5,
      shadowRadius: 15,
      elevation: 20,
   },
   cardHalf: {
      position: 'absolute',
      left: 0,
      right: 0,
      overflow: 'hidden',
      justifyContent: 'center',
      backfaceVisibility: 'hidden',
      borderColor: 'rgba(255,255,255,0.08)',
      borderWidth: 1,
   },
   topHalf: {
      top: 0,
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      borderBottomWidth: 0,
      transformOrigin: 'bottom',
   },
   bottomHalf: {
      borderBottomLeftRadius: 12,
      borderBottomRightRadius: 12,
      borderTopWidth: 0,
      transformOrigin: 'top',
   },
   number: {
      color: '#ffffff',
      fontWeight: '900',
      fontVariant: ['tabular-nums'],
      position: 'absolute',
      width: '100%',
      textAlign: 'center',
      fontFamily: 'JB-Mono',
   },
   separator: {
      position: 'absolute',
      left: 0,
      right: 0,
      height: 2,
      backgroundColor: 'rgba(0,0,0,1)',
      zIndex: 20,
   },
   shineHighlight: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 1,
      backgroundColor: 'rgba(255,255,255,0.2)',
   }
});

export default React.memo(FlipCard);