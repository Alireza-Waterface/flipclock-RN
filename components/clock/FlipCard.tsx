import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import Animated, {
   Easing,
   Extrapolation,
   interpolate,
   useAnimatedStyle,
   useSharedValue,
   withTiming,
} from 'react-native-reanimated';

interface FlipCardProps {
   number: string | number;
   width?: number;
   height?: number;
   fontSize?: number;
   textColor?: string;
}

interface TransitionProps {
   from: string | number;
   to: string | number;
   width: number;
   height: number;
   fontSize: number;
   textColor: string;
}

const CardHalf = React.memo(({ num, type, fontSize, textColor, halfHeight }: any) => {
   const isTop = type === 'top';
   return (
      <LinearGradient
         colors={isTop
         ? ['rgba(60,60,65,1)', 'rgba(30,30,35,1)']
         : ['rgba(30,30,35,1)', 'rgba(20,20,25,1)']
         }
         style={[styles.gradient, { height: halfHeight }]}
      >
         <View style={[styles.textWrapper, { height: halfHeight * 2, top: isTop ? 0 : -halfHeight }]}>
            <Text style={[styles.number, { fontSize, color: textColor }]}>
               {num}
            </Text>
         </View>
         {isTop && <View style={styles.shineHighlight} />}
      </LinearGradient>
   );
});
CardHalf.displayName = 'CardHalf';

const FlipTransition = ({ from, to, width, height, fontSize, textColor }: TransitionProps) => {
   const animatedValue = useSharedValue(0);
   const halfHeight = height / 2;

   useEffect(() => {
      animatedValue.value = withTiming(1, {
         duration: 800,
         easing: Easing.out(Easing.cubic),
      });
   }, [animatedValue]);

   const topFlipStyle = useAnimatedStyle(() => {
      const rotateX = interpolate(animatedValue.value, [0, 0.5], [0, -90], Extrapolation.CLAMP);
      return {
         transform: [{ perspective: 1200 }, { rotateX: `${rotateX}deg` }],
         opacity: animatedValue.value < 0.5 ? 1 : 0,
         zIndex: 10,
      };
   });

   const bottomFlipStyle = useAnimatedStyle(() => {
      const rotateX = interpolate(animatedValue.value, [0.5, 1], [90, 0], Extrapolation.CLAMP);
      return {
         transform: [{ perspective: 1200 }, { rotateX: `${rotateX}deg` }],
         opacity: animatedValue.value >= 0.5 ? 1 : 0,
         zIndex: 11,
      };
   });

   const sharedProps = { fontSize, textColor, halfHeight };

   return (
      <View style={{ width, height }}>
         <View style={[styles.cardHalf, styles.topHalf, { height: halfHeight }]}>
         <CardHalf num={to} type="top" {...sharedProps} />
         </View>

         <View style={[styles.cardHalf, styles.bottomHalf, { height: halfHeight, top: halfHeight }]}>
         <CardHalf num={from} type="bottom" {...sharedProps} />
         </View>

         <Animated.View style={[styles.cardHalf, styles.topHalf, { height: halfHeight }, topFlipStyle]}>
         <CardHalf num={from} type="top" {...sharedProps} />
         </Animated.View>

         <Animated.View style={[styles.cardHalf, styles.bottomHalf, { height: halfHeight, top: halfHeight }, bottomFlipStyle]}>
         <CardHalf num={to} type="bottom" {...sharedProps} />
         </Animated.View>

         <View style={[styles.separator, { top: halfHeight - 1 }]} />
      </View>
   );
};

const FlipCard: React.FC<FlipCardProps> = ({
   number,
   width = 150,
   height = 200,
   fontSize = 120,
   textColor = '#ffffff'
}) => {
   const previousNumber = useRef(number);
   const fromValue = previousNumber.current;

   if (previousNumber.current !== number) {
      previousNumber.current = number;
   }

   return (
      <View style={[styles.container, { width, height }]}>
         <FlipTransition
            key={number}
            from={fromValue}
            to={number}
            width={width}
            height={height}
            fontSize={fontSize}
            textColor={textColor}
         />
      </View>
   );
};

const styles = StyleSheet.create({
   container: {
      backgroundColor: 'transparent',
      borderRadius: 12,
      ...Platform.select({
         web: { boxShadow: '0px 10px 20px rgba(0,0,0,0.4)' },
         default: { elevation: 15, shadowColor: '#000', shadowOpacity: 0.5, shadowRadius: 10 }
      })
   },
   cardHalf: {
      position: 'absolute',
      left: 0,
      right: 0,
      overflow: 'hidden',
      backfaceVisibility: 'hidden',
      backgroundColor: '#1a1a1a',
   },
   topHalf: {
      borderTopLeftRadius: 12,
      borderTopRightRadius: 12,
      transformOrigin: 'bottom',
   },
   bottomHalf: {
      borderBottomLeftRadius: 12,
      borderBottomRightRadius: 12,
      transformOrigin: 'top',
   },
   gradient: {
      justifyContent: 'center',
      alignItems: 'center',
   },
   textWrapper: {
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
   },
   number: {
      fontWeight: '800',
      textAlign: 'center',
      fontFamily: 'JB-Mono',
   },
   separator: {
      position: 'absolute',
      left: 0,
      right: 0,
      height: 2,
      backgroundColor: 'rgba(0,0,0,0.6)',
      zIndex: 20,
   },
   shineHighlight: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      height: 1,
      backgroundColor: 'rgba(255,255,255,0.1)',
   }
});

export default React.memo(FlipCard);