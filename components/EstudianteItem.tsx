import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function EstudianteItem({ estudiante, onPress }: any) {
  return (
    <Pressable onPress={onPress}>
      <View style={styles.item}>
        <View>
          <Text style={styles.nombre}>Nombre: {estudiante.nombre}</Text>
          <Text style={styles.edad}>Edad: {estudiante.edad}</Text>
        </View>
        <Text style={styles.icono}>🖼️</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    borderBottomWidth: 1,
    borderBottomColor: '#aaaaaa',
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  edad: {
    fontSize: 17,
    marginTop: 7,
  },
  icono: {
    fontSize: 35,
  },
});
