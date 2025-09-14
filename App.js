import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import ColorChange from './Activity 5/ColorChange';
import CounterApp from './Activity 5/CounterApp';

export default function App() {
  return (
    <View style={styles.container}>
      
      <ColorChange/>
      <CounterApp/>


      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
