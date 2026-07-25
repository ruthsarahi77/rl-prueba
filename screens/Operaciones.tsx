import React, { useState } from 'react';
import { Alert, Button, Text, TextInput, View } from 'react-native';
import { push, ref, set } from 'firebase/database';

import { estiloGlobal } from '../styles/EstiloGlobal';
import { db } from '../firebase/config';

export default function Operaciones() {
  const [cedula, setcedula] = useState('');
  const [nombre, setnombre] = useState('');
  const [edad, setedad] = useState('');
  const [curso, setcurso] = useState('');

  function validarEstudiante() {
    if (
      cedula.trim() === '' ||
      nombre.trim() === '' ||
      edad.trim() === '' ||
      curso.trim() === ''
    ) {
      Alert.alert('Error', 'Todos los campos son obligatorios');
      return;
    }

    const edadNumero = Number(edad);

    if (isNaN(edadNumero)) {
      Alert.alert('Error', 'La edad debe ser numérica');
      return;
    }

    if (edadNumero < 18) {
      Alert.alert('Error', 'No se permite registrar estudiantes menores de edad');
      return;
    }

    if (curso.trim().toLowerCase() === 'angular') {
      Alert.alert(
        'Confirmación',
        'Para tomar el curso de Angular es necesario conocer desarrollo web. ¿Desea continuar?',
        [
          { text: 'No', style: 'cancel' },
          { text: 'Sí', onPress: guardarEstudiante },
        ]
      );
    } else {
      guardarEstudiante();
    }
  }

  function guardarEstudiante() {
    const estudianteRef = push(ref(db, 'estudiantes'));

    set(estudianteRef, {
      cedula: cedula,
      nombre: nombre,
      edad: Number(edad),
      curso: curso,
    })
      .then(() => {
        Alert.alert('Mensaje', 'Estudiante guardado con éxito');
        setcedula('');
        setnombre('');
        setedad('');
        setcurso('');
      })
      .catch(() => {
        Alert.alert('Error', 'No se pudo guardar el estudiante');
      });
  }

  return (
    <View style={estiloGlobal.contenedor}>
      <Text style={estiloGlobal.titulo}>Operaciones</Text>
      

      <TextInput
        placeholder="Cédula"
        value={cedula}
        onChangeText={setcedula}
        keyboardType="numeric"
        style={estiloGlobal.input}
      />

      <TextInput
        placeholder="Nombre del estudiante"
        value={nombre}
        onChangeText={setnombre}
        style={estiloGlobal.input}
      />

      <TextInput
        placeholder="Edad del estudiante"
        value={edad}
        onChangeText={setedad}
        keyboardType="numeric"
        style={estiloGlobal.input}
      />

      <TextInput
        placeholder="Curso"
        value={curso}
        onChangeText={setcurso}
        style={estiloGlobal.input}
      />

      <View style={estiloGlobal.boton}>
        <Button title="Guardar" onPress={validarEstudiante} />
      </View>
    </View>
  );
}
