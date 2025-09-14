import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import CommentApp from './MidAct1/CommentApp';
import MessengerApp from './MidAct1/MessengerApp';

export default function App() {
  return (
    <View style={styles.container}>
      
      <CommentApp/>
      <MessengerApp/>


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
