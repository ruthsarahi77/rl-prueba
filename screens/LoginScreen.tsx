import React, { useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';

import { estiloGlobal } from '../styles/EstiloGlobal';
import { auth } from '../firebase/config';

export default function Login({ navigation }: any) {
  const [correo, setcorreo] = useState('');
  const [contrasenia, setcontrasenia] = useState('');

  function login() {
    if (correo.trim() === '' || contrasenia.trim() === '') {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }

    signInWithEmailAndPassword(auth, correo, contrasenia)
      .then(() => {
        navigation.replace('Tab');
      })
      .catch(() => {
        Alert.alert('Error', 'Correo o contraseña incorrectos');
      });
  }

  return (
    <View style={estiloGlobal.contenedor}>
      <Text style={estiloGlobal.titulo}>LOGIN</Text>
      

      <TextInput
        placeholder="Ingrese correo"
        value={correo}
        onChangeText={setcorreo}
        keyboardType="email-address"
        autoCapitalize="none"
        style={estiloGlobal.input}
      />

      <TextInput
        placeholder="Ingrese contraseña"
        value={contrasenia}
        onChangeText={setcontrasenia}
        secureTextEntry
        style={estiloGlobal.input}
      />

      <View style={estiloGlobal.boton}>
        <Button title="Login" onPress={login} />
      </View>

      <Text
        style={estiloGlobal.textoEnlace}
        onPress={() => navigation.navigate('Registro')}
      >
        Registrarse aquí
      </Text>
    </View>
  );
}
