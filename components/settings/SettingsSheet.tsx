import { BottomSheetBackdrop, BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { APP_THEMES, TEXT_COLORS } from '../../constants/appThemes';
import { useSettingsStore } from '../../store/useSettingsStore';

interface SettingsSheetProps {
  bottomSheetRef: React.RefObject<BottomSheetModal | null>;
}

export const SettingsSheet = ({ bottomSheetRef }: SettingsSheetProps) => {
   const {
      is24Hour, showSeconds, textColor, themeId,
      toggleFormat, toggleSeconds, setTextColor, setThemeId
   } = useSettingsStore();

   const snapPoints = useMemo(() => ['50%'], []);

   const renderBackdrop = (props: any) => (
      <BottomSheetBackdrop {...props} disappearsOnIndex={-1} appearsOnIndex={0} opacity={0.7} />
   );

   return (
      <BottomSheetModal
         ref={bottomSheetRef}
         snapPoints={snapPoints}
         backdropComponent={renderBackdrop}
         backgroundStyle={{ backgroundColor: '#1e1e1e' }}
         handleIndicatorStyle={{ backgroundColor: '#666' }}
      >
         <BottomSheetView style={styles.contentContainer}>
            <Text style={styles.title}>تنظیمات</Text>

            <View style={styles.row}>
               <Text style={styles.label}>فرمت ۲۴ ساعته</Text>
               <Switch value={is24Hour} onValueChange={toggleFormat} trackColor={{ true: '#4CAF50', false: '#555' }} />
            </View>

            <View style={styles.row}>
               <Text style={styles.label}>نمایش ثانیه</Text>
               <Switch value={showSeconds} onValueChange={toggleSeconds} trackColor={{ true: '#4CAF50', false: '#555' }} />
            </View>

            <Text style={styles.sectionHeader}>رنگ متن</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollRow}>
               {TEXT_COLORS.map((color) => (
                  <TouchableOpacity
                     key={color}
                     onPress={() => setTextColor(color)}
                     style={[
                        styles.colorCircle,
                        { backgroundColor: color },
                        textColor === color && styles.selectedBorder
                     ]}
                  />
               ))}
            </ScrollView>

            <Text style={styles.sectionHeader}>تم برنامه</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollRow}>
               {APP_THEMES.map((theme) => (
                  <TouchableOpacity
                     key={theme.id}
                     onPress={() => setThemeId(theme.id)}
                     style={[
                        styles.themeCard,
                        themeId === theme.id && styles.selectedBorder
                     ]}
                     >
                     <LinearGradient colors={theme.colors} style={styles.themePreview} />
                     <Text style={styles.themeName}>{theme.name}</Text>
                  </TouchableOpacity>
               ))}
            </ScrollView>
         </BottomSheetView>
      </BottomSheetModal>
   );
};

const styles = StyleSheet.create({
   contentContainer: {
      flex: 1,
      padding: 20,
      paddingBottom: 40,
   },
   title: {
      fontSize: 24,
      color: 'white',
      fontFamily: 'RobotoMono-Bold',
      marginBottom: 10,
      textAlign: 'center',
   },
   sectionHeader: {
      fontSize: 16,
      color: '#aaa',
      marginTop: 10,
      marginBottom: 10,
      textAlign: 'right',
   },
   row: {
      flexDirection: 'row-reverse',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 10,
   },
   label: {
      color: 'white',
      fontSize: 16,
      fontFamily: 'RobotoMono-Bold',
   },
   scrollRow: {
      flexDirection: 'row',
   },
   colorCircle: {
      width: 40,
      height: 40,
      borderRadius: 20,
      marginRight: 10,
   },
   themeCard: {
      marginRight: 15,
      alignItems: 'center',
   },
   themePreview: {
      width: 60,
      height: 40,
      borderRadius: 8,
      marginBottom: 5,
   },
   themeName: {
      color: '#ccc',
      fontSize: 10,
   },
   selectedBorder: {
      borderWidth: 2,
      borderColor: 'white',
   },
});