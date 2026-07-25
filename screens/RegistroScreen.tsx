import React, { useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { ref, set } from 'firebase/database';

import { estiloGlobal } from '../styles/EstiloGlobal';
import { auth, db } from '../firebase/config';

export default function Registro({ navigation }: any) {
  const [correo, setcorreo] = useState('');
  const [contrasenia, setcontrasenia] = useState('');
  const [usuario, setusuario] = useState('');
  const [celular, setcelular] = useState('');

  function registro() {
    if (
      correo.trim() === '' ||
      contrasenia.trim() === '' ||
      usuario.trim() === '' ||
      celular.trim() === ''
    ) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }

    createUserWithEmailAndPassword(auth, correo, contrasenia)
      .then((userCredential) => {
        const user = userCredential.user;
        guardarUsuario(user.uid);
      })
      .catch((error) => {
        Alert.alert('Error', error.message);
      });
  }

  function guardarUsuario(uid: string) {
    set(ref(db, 'usuarios/' + uid), {
      correo: correo,
      usuario: usuario,
      celular: celular,
    })
      .then(() => {
        Alert.alert('Mensaje', 'Usuario registrado correctamente', [
          {
            text: 'Aceptar',
            onPress: () => navigation.navigate('Login'),
          },
        ]);
      })
      .catch(() => {
        Alert.alert('Error', 'No se pudieron guardar los datos del usuario');
      });
  }

  return (
    <View style={estiloGlobal.contenedor}>
      <Text style={estiloGlobal.titulo}>Registro</Text>
      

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

      <TextInput
        placeholder="Ingrese usuario"
        value={usuario}
        onChangeText={setusuario}
        style={estiloGlobal.input}
      />

      <TextInput
        placeholder="Número de celular"
        value={celular}
        onChangeText={setcelular}
        keyboardType="phone-pad"
        style={estiloGlobal.input}
      />

      <View style={estiloGlobal.boton}>
        <Button title="Registro" color="green" onPress={registro} />
      </View>
    </View>
  );
}
