import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput, Keyboard } from 'react-native';

export default function App() {

  const [num1, setNum1] = React.useState('');
  const [num2, setNum2] = React.useState('');
  const [vastaus, setVastaus] = React.useState(0);

  const plus = () => {
    setVastaus(Number(num1) + Number(num2));
    Keyboard.dismiss();
  };

  const minus = () => {
    setVastaus(Number(num1) - Number(num2));
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <View>
        <Text>Result: {vastaus} </Text>
        <StatusBar style='auto' />
      </View>

      <TextInput
        style={styles.input}
        onChangeText={text => setNum1(text)}
        value={num1}
        keyboardType='numeric'
      />

      <TextInput
        style={styles.input}
        onChangeText={text => setNum2(text)}
        value={num2}
        keyboardType='numeric'
      />

      <View style={styles.napit}>
        <Button title='+' onPress={plus} />
        <View style={{ width: 20 }} />
        <Button title='-' onPress={minus} />
      </View>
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

  input: {
    width: '50%',
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    padding: 10,
    textAlign: 'center',
  },

  napit: {
    flexDirection: 'row',
    marginTop: 10,
  },
});