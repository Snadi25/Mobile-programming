import React, { useState } from 'react';
import { StyleSheet, Text, View, Button, TextInput, Keyboard, } from 'react-native';

import { StatusBar } from 'expo-status-bar';

export default function Calculator({ navigation }) {

  const [num1, setNum1] = useState('');
  const [num2, setNum2] = useState('');
  const [vastaus, setVastaus] = useState(0);

  const [historia, setHistoria] = useState([]);

  const laske = (operaattori) => {
    const n1 = Number(num1);
    const n2 = Number(num2);
    let tulos = 0;


    if (operaattori === '+') {
      tulos = n1 + n2;
    } else {
      tulos = n1 - n2;
    }

    setVastaus(tulos);
    const uusiMerkinta = `${n1} ${operaattori} ${n2} = ${tulos}`;
    setHistoria([...historia, { key: String(Date.now()), text: uusiMerkinta }]);

    setNum1('');
    setNum2('');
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
        <Button title='+' onPress={() => laske('+')} />
        <View style={{ width: 20 }} />
        <Button title='-' onPress={() => laske('-')} />
        <View style={{ width: 20 }} />
        <Button
          title='History'
          onPress={() => navigation.navigate('History', { history: historia })}
        />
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
    textAlign: 'center',
  },

  napit: {
    flexDirection: 'row',
    marginTop: 10,
  },

});