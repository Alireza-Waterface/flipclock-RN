import { Ionicons } from '@expo/vector-icons';
import {
   BottomSheetBackdrop,
   BottomSheetModal,
   BottomSheetScrollView,
   BottomSheetTextInput
} from '@gorhom/bottom-sheet';
import React, { useMemo, useRef, useState } from 'react';
import { Keyboard, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { useCountdownStore } from '../../store/useCountdownStore';

interface Props {
   bottomSheetRef: React.RefObject<BottomSheetModal | null>;
}

export const CountdownSheet = ({ bottomSheetRef }: Props) => {
   const { startCountdown, addPreset, presets, removePreset, startPreset } = useCountdownStore();
   const [hours, setHours] = useState('00');
   const [minutes, setMinutes] = useState('05');

   const [errorMsg, setErrorMsg] = useState<string | null>(null);
   const errorTimeoutRef = useRef<ReturnType<typeof setInterval>>(null);

   const snapPoints = useMemo(() => ['65%'], []);

   const showError = (msg: string) => {
      setErrorMsg(msg);
      if (errorTimeoutRef.current) clearTimeout(errorTimeoutRef.current);

      errorTimeoutRef.current = setTimeout(() => {
         setErrorMsg(null);
      }, 3000);
   };

   const handleStart = () => {
      Keyboard.dismiss();
      const h = parseInt(hours) || 0;
      const m = parseInt(minutes) || 0;
      if (h === 0 && m === 0) {
         showError('زمان نمی‌تواند صفر باشد');
         return;
      }

      startCountdown(h, m);
      bottomSheetRef.current?.dismiss();
   };

   const handleAddPreset = () => {
      Keyboard.dismiss();
      const h = parseInt(hours) || 0;
      const m = parseInt(minutes) || 0;

      if (h === 0 && m === 0) {
         showError('زمان نمی‌تواند صفر باشد');
         return;
      }

      const isAdded = addPreset(h, m);

      if (isAdded) {
         setErrorMsg(null);
      } else {
         showError('این زمان قبلاً به لیست اضافه شده است');
      }

      addPreset(h, m);
   };

   const handlePlayPreset = (totalSeconds: number) => {
      startPreset(totalSeconds);
      bottomSheetRef.current?.dismiss();
   };

   const formatTime = (totalSeconds: number) => {
      const h = Math.floor(totalSeconds / 3600);
      const m = Math.floor((totalSeconds % 3600) / 60);
      if (h > 0 && m > 0) return `${h} ساعت و ${m} دقیقه`;
      else if (h > 0) return `${h} ساعت`;
      return `${m} دقیقه`;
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
         android_keyboardInputMode="adjustResize"
      >
         <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <BottomSheetScrollView contentContainerStyle={styles.contentContainer}>
               <Text style={styles.title}>شمارش معکوس</Text>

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
                     />
                  </View>
               </View>

               {errorMsg && (
                  <View style={styles.errorContainer}>
                     <Ionicons name="alert-circle" size={16} color="#FF5252" />
                     <Text style={styles.errorText}>{errorMsg}</Text>
                  </View>
               )}

               <View style={styles.actionRow}>
                  <TouchableOpacity style={styles.addButton} onPress={handleAddPreset}>
                     <Ionicons name="add" size={24} color="#4CAF50" />
                     <Text style={styles.addText}>افزودن به لیست</Text>
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.startButton} onPress={handleStart}>
                     <Ionicons name="play" size={24} color="white" style={{ marginRight: 5 }} />
                     <Text style={styles.startText}>شروع</Text>
                  </TouchableOpacity>
               </View>

               <View style={styles.divider} />

               <View style={styles.listContainer}>
                  <Text style={styles.sectionTitle}>زمان‌های محبوب</Text>

                  {presets.length === 0 ? (
                     <Text style={styles.emptyText}>لیست خالی است</Text>
                  ) : (
                     presets.map((item) => (
                        <View key={item.id} style={styles.presetItem}>
                           <TouchableOpacity onPress={() => removePreset(item.id)} style={styles.deleteBtn}>
                              <Ionicons name="trash-outline" size={20} color="#FF5252" />
                           </TouchableOpacity>

                           <Text style={styles.presetText}>{formatTime(item.totalSeconds)}</Text>

                           <TouchableOpacity
                              style={styles.playPresetBtn}
                              onPress={() => handlePlayPreset(item.totalSeconds)}
                           >
                              <Ionicons name="play" size={20} color="white" />
                           </TouchableOpacity>
                        </View>
                     ))
                  )}
               </View>

            </BottomSheetScrollView>
         </TouchableWithoutFeedback>
      </BottomSheetModal>
   );
};

const styles = StyleSheet.create({
   contentContainer: {
      padding: 20,
      alignItems: 'center',
      paddingBottom: 50,
   },
   title: { fontSize: 20, color: 'white', marginBottom: 20 },

   inputContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
   inputWrapper: { alignItems: 'center' },
   label: { color: '#aaa', marginBottom: 5, fontSize: 12 },
   input: {
      backgroundColor: '#333',
      color: 'white',
      fontSize: 32,
      fontFamily: 'JB-Mono',
      padding: 15,
      borderRadius: 12,
      width: 80,
      textAlign: 'center',
   },
   colon: { color: 'white', fontSize: 32, marginHorizontal: 10, marginTop: 20 },

   actionRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      width: '100%',
      marginBottom: 20,
      gap: 10,
   },
   addButton: {
      flex: 1,
      flexDirection: 'row',
      backgroundColor: 'rgba(76, 175, 80, 0.15)',
      paddingVertical: 12,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: '#4CAF50',
   },
   addText: { color: '#4CAF50', fontWeight: 'bold', marginLeft: 5 },
   startButton: {
      flex: 1,
      flexDirection: 'row',
      backgroundColor: '#4CAF50',
      paddingVertical: 12,
      borderRadius: 12,
      justifyContent: 'center',
      alignItems: 'center',
   },
   startText: { color: 'white', fontSize: 18, fontWeight: 'bold' },

   divider: {
      width: '100%',
      height: 1,
      backgroundColor: '#333',
      marginBottom: 20,
   },
   listContainer: {
      width: '100%',
   },
   sectionTitle: {
      color: '#ccc',
      fontSize: 14,
      marginBottom: 10,
      textAlign: 'right',
   },
   emptyText: {
      color: '#666',
      textAlign: 'center',
      marginTop: 10,
   },
   presetItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#2a2a2a',
      padding: 10,
      borderRadius: 10,
      marginBottom: 10,
      justifyContent: 'space-between',
   },
   presetText: {
      color: 'white',
      fontSize: 16,
      flex: 1,
      textAlign: 'center',
   },
   playPresetBtn: {
      backgroundColor: '#4CAF50',
      padding: 8,
      borderRadius: 8,
   },
   deleteBtn: {
      padding: 8,
   },
   errorContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: 'rgba(255, 82, 82, 0.1)',
      paddingVertical: 8,
      paddingHorizontal: 15,
      borderRadius: 8,
      marginBottom: 15,
      borderWidth: 1,
      borderColor: 'rgba(255, 82, 82, 0.3)',
   },
   errorText: {
      color: '#FF5252',
      fontSize: 12,
      marginLeft: 5,
   },
});