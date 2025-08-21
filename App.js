import { Text, View, Button, TextInput } from 'react-native';
import React, { useState } from 'react';
import styles from './styles';

export default function App() {
  const [counter, setCounter] = useState(0); //declarar e inicializar el contador en 0 

  const increment = () => setCounter(counter + 1);
  const decrement = () => setCounter(counter - 1);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi primer contador en React Native</Text>

      <TextInput
        style={styles.input}
        value={counter.toString()}
        keyboardType="numeric"
        placeholder="Ingresa un número"
        onChangeText={text => setCounter(parseInt(text) || 0)}
      />

      <Text style={styles.counterText}>Contador: {counter}</Text>

      <View style={styles.buttonContainer}>
        <View style={styles.button}>
          <Button title="Incrementar" color="#2E86C1" onPress={increment} />
        </View>
        <View style={styles.button}>
          <Button title="Decrementar" color="#d23220ff" onPress={decrement} />
        </View>
      </View>
    </View>
  );
}


