import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput, Alert } from 'react-native';

export default function App() {

  const [arvaus, setArvaus] = React.useState('');
  const [viesti, setViesti] = React.useState('Guess a number between 1-100');
  const [oikeaNum, setOikeaNum] = React.useState(Math.floor(Math.random() * 100) + 1);
  const [laskuri, setLaskuri] = React.useState(1);

  const uusiPeli = () => {
    setOikeaNum(Math.floor(Math.random() * 100) + 1);
    setLaskuri(1);
    setViesti('Guess a number between 1-100');
    setArvaus('');
  };

  const teeArvaus = () => {
    const numero = parseInt(arvaus);

    if (numero < oikeaNum) {
      setViesti(`Your guess ${numero} is too low`);
      setLaskuri(laskuri + 1);
    } else if (numero > oikeaNum) {
      setViesti(`Your guess ${numero} is too high`);
      setLaskuri(laskuri + 1);
    } else {
      Alert.alert(
        'Result',
        `You guessed the number in ${laskuri} guesses`,
        [{ text: 'OK', onPress: () => uusiPeli() }]
      );
    }

    setArvaus('');
  };

  return (
    <View style={styles.container}>
      <View>
        <Text style={{ marginBottom: 20 }}>{viesti}</Text>
      </View>

      <TextInput
        style={styles.input}
        onChangeText={text => setArvaus(text)}
        value={arvaus}
        keyboardType='numeric'
      />

      <View style={styles.nappi}>
        <Button title='MAKE GUESS' onPress={teeArvaus} />
      </View>

      <StatusBar style='auto' />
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

  nappi: {
    marginTop: 10,
  },
});


