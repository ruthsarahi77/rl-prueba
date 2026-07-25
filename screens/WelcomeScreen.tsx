import React from 'react';
import { Button, Text, View } from 'react-native';
import { estiloGlobal } from '../styles/EstiloGlobal';

export default function Welcome({ navigation }: any) {
  return (
    <View style={estiloGlobal.contenedor}>
      <Text style={estiloGlobal.titulo}>WELCOME</Text>
      

      <View style={estiloGlobal.boton}>
        <Button title="LOGIN" onPress={() => navigation.navigate('Login')} />
      </View>

      <View style={estiloGlobal.boton}>
        <Button title="REGISTRO" onPress={() => navigation.navigate('Registro')} />
      </View>

      <Text style={{ fontSize: 16, textAlign: 'center', marginTop: 50 }}>
        Desarrollado por: Ruth López
      </Text>
    </View>
  );
}
