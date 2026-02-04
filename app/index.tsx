import { StyleSheet, View } from 'react-native';
import { ClockContainer } from '../components/clock/ClockContainer';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ClockContainer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#121212', // پس‌زمینه تیره اپلیکیشن
  },
});