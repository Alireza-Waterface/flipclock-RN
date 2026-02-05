import {
   BottomSheetBackdrop,
   BottomSheetModal,
   BottomSheetTextInput,
   BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, { useMemo, useState } from 'react';
import { Keyboard, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { useCountdownStore } from '../../store/useCountdownStore';

interface Props {
   bottomSheetRef: React.RefObject<BottomSheetModal | null>;
}

export const CountdownSheet = ({ bottomSheetRef }: Props) => {
   const startCountdown = useCountdownStore(s => s.startCountdown);
   const [hours, setHours] = useState('00');
   const [minutes, setMinutes] = useState('10');

   const snapPoints = useMemo(() => ['45%'], []);

   const handleStart = () => {
      Keyboard.dismiss();

      const h = parseInt(hours) || 0;
      const m = parseInt(minutes) || 0;
      if (h === 0 && m === 0) return;

      startCountdown(h, m);
      bottomSheetRef.current?.dismiss();
   };

   const renderBackdrop = (props: any) => (
      <BottomSheetBackdrop
         {...props}
         disappearsOnIndex={-1}
         appearsOnIndex={0}
         opacity={0.7}
         onPress={Keyboard.dismiss}
      />
   );

   return (
      <BottomSheetModal
         ref={bottomSheetRef}
         snapPoints={snapPoints}
         backdropComponent={renderBackdrop}
         backgroundStyle={{ backgroundColor: '#1e1e1e' }}
         handleIndicatorStyle={{ backgroundColor: '#666' }}
         keyboardBehavior="fillParent"
         keyboardBlurBehavior="restore"
         android_keyboardInputMode="adjustResize"
      >
         <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <BottomSheetView style={styles.contentContainer}>
               <Text style={styles.title}>شروع شمارش معکوس</Text>

               <View style={styles.inputContainer}>

                  <View style={styles.inputWrapper}>
                     <Text style={styles.label}>ساعت</Text>
                     <BottomSheetTextInput
                        style={styles.input}
                        keyboardType="number-pad"
                        maxLength={2}
                        value={hours}
                        onChangeText={setHours}
                        placeholder="00"
                        placeholderTextColor="#555"
                        returnKeyType="done"
                        onSubmitEditing={Keyboard.dismiss}
                     />
                  </View>

                  <Text style={styles.colon}>:</Text>

                  <View style={styles.inputWrapper}>
                     <Text style={styles.label}>دقیقه</Text>
                     <BottomSheetTextInput
                        style={styles.input}
                        keyboardType="number-pad"
                        maxLength={2}
                        value={minutes}
                        onChangeText={setMinutes}
                        placeholder="00"
                        placeholderTextColor="#555"
                        returnKeyType="done"
                        onSubmitEditing={Keyboard.dismiss}
                     />
                  </View>
               </View>

               <TouchableOpacity style={styles.startButton} onPress={handleStart}>
                  <Text style={styles.startText}>شروع</Text>
               </TouchableOpacity>

            </BottomSheetView>
         </TouchableWithoutFeedback>
      </BottomSheetModal>
   );
};

const styles = StyleSheet.create({
   contentContainer: {
      flex: 1,
      padding: 20,
      alignItems: 'center',
   },
   title: { fontSize: 20, color: 'white', marginBottom: 30 },
   inputContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 30 },
   inputWrapper: { alignItems: 'center' },
   label: { color: '#aaa', marginBottom: 5, fontSize: 12 },
   input: {
      backgroundColor: '#333',
      color: 'white',
      fontSize: 32,
      padding: 15,
      borderRadius: 12,
      width: 80,
      textAlign: 'center',
      fontFamily: 'JB-Mono'
   },
   colon: { color: 'white', fontSize: 32, marginHorizontal: 10, marginTop: 20 },
   startButton: {
      backgroundColor: '#4CAF50',
      paddingVertical: 15,
      paddingHorizontal: 40,
      borderRadius: 30,
      width: '100%',
   },
   startText: { color: 'white', fontSize: 18, textAlign: 'center', fontWeight: 'bold' },
});