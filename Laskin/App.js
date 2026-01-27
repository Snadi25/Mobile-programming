import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput, Keyboard, FlatList } from 'react-native';

export default function App() {

  const [num1, setNum1] = React.useState('');
  const [num2, setNum2] = React.useState('');
  const [vastaus, setVastaus] = React.useState(0);

  const [historia, setHistoria] = React.useState([]);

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
    setHistoria(prev => [...prev, { key: String(Date.now()), text: uusiMerkinta }]);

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
      </View>

      <View style={styles.historiantyyli}>
        <Text>History:</Text>
        <FlatList data={historia} renderItem={({ item }) => (
          <Text>{item.text}</Text>
        )}
          keyExtractor={item => item.key}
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
    paddingTop: 100,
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

  historiantyyli: {
    flex: 1,
    alignItems: 'center',
    marginTop: 20,
  }
});