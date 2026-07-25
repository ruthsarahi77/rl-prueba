import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { onAuthStateChanged } from 'firebase/auth';
import { onValue, ref } from 'firebase/database';

import { estiloGlobal } from '../styles/EstiloGlobal';
import { auth, db } from '../firebase/config';

export default function Perfil() {
  const [usuario, setusuario] = useState<any>({});

  useEffect(() => {
    const cancelar = onAuthStateChanged(auth, (user) => {
      if (user) {
        leerUsuario(user.uid);
      }
    });

    return cancelar;
  }, []);

  function leerUsuario(uid: string) {
    const usuarioRef = ref(db, 'usuarios/' + uid);

    onValue(usuarioRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setusuario(data);
      }
    });
  }

  return (
    <View style={[estiloGlobal.contenedor, { justifyContent: 'flex-start' }]}>
      <Text style={estiloGlobal.titulo}>Perfil</Text>

      <Text style={estiloGlobal.subtitulo}>Información de perfil</Text>
      <View style={estiloGlobal.seccion}>
        <Text style={estiloGlobal.texto}>Nombre completo</Text>
        <Text style={estiloGlobal.texto}>{usuario.usuario}</Text>
      </View>

      <View style={estiloGlobal.seccion}>
        <Text style={estiloGlobal.texto}>Saludo de bienvenida</Text>
        <Text style={estiloGlobal.texto}>Bienvenido/a, {usuario.usuario}</Text>
      </View>

      <View style={estiloGlobal.seccion}>
        <Text style={estiloGlobal.texto}>Autorización de uso de datos</Text>
        <Text style={estiloGlobal.texto}>Estado: Autorizado</Text>
      </View>

      <Text style={[estiloGlobal.subtitulo, { marginTop: 15 }]}>
        Mantén actualizada tu información
      </Text>

      <View style={estiloGlobal.seccion}>
        <Text style={estiloGlobal.texto}>Número de celular</Text>
        <Text style={estiloGlobal.texto}>{usuario.celular}</Text>
      </View>

      <View style={estiloGlobal.seccion}>
        <Text style={estiloGlobal.texto}>Correo electrónico</Text>
        <Text style={estiloGlobal.texto}>{usuario.correo}</Text>
      </View>
    </View>
  );
}
