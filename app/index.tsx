import { useState } from 'react';
import { Button, StyleSheet, View } from 'react-native';
import FlipCard from '../components/clock/FlipCard';

export default function HomeScreen() {
  const [count, setCount] = useState(10);

  return (
    <View style={styles.container}>
      <FlipCard number={count} size={200} />

      <View style={{ marginTop: 50 }}>
        <Button title="تغییر عدد" onPress={() => setCount(c => c + 1)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#111',
  },
});