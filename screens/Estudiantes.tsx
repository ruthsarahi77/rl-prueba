import React, { useEffect, useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { onValue, ref } from 'firebase/database';
import { db } from '../firebase/config';
import EstudianteItem from '../components/EstudianteItem';


export default function Estudiantes() {
  const [estudiantes, setestudiantes] = useState<any[]>([]);
  const [seleccionado, setseleccionado] = useState<any>(null);
  const [modalVisible, setmodalVisible] = useState(false);

  useEffect(() => {
    leerEstudiantes();
  }, []);

  function leerEstudiantes() {
    const estudiantesRef = ref(db, 'estudiantes');

    onValue(estudiantesRef, (snapshot) => {
      const data = snapshot.val();
      const lista: any[] = [];

      if (data) {
        Object.keys(data).forEach((key) => {
          lista.push({ id: key, ...data[key] });
        });
      }

      setestudiantes(lista);
    });
  }

  function mostrarDetalle(estudiante: any) {
    setseleccionado(estudiante);
    setmodalVisible(true);
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>ESTUDIANTES</Text>

      <FlatList
        data={estudiantes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <EstudianteItem
            estudiante={item}
            onPress={() => mostrarDetalle(item)}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.vacio}>No existen estudiantes registrados</Text>
        }
      />

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.fondoModal}>
          <View style={styles.modal}>
            <Text style={styles.tituloModal}>Detalle del estudiante</Text>
            <Text style={styles.textoModal}>NOMBRE: {seleccionado?.nombre}</Text>
            <Text style={styles.textoModal}>EDAD: {seleccionado?.edad}</Text>
            <Text style={styles.textoModal}>CURSO: {seleccionado?.curso}</Text>

            <Pressable
              style={styles.botonCerrar}
              onPress={() => setmodalVisible(false)}
            >
              <Text style={styles.textoBoton}>Cerrar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 15,
  },
  titulo: {
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 18,
  },
  vacio: {
    fontSize: 17,
    textAlign: 'center',
    marginTop: 30,
  },
  fondoModal: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 25,
  },
  modal: {
    backgroundColor: '#ffffff',
    padding: 25,
    borderRadius: 10,
  },
  tituloModal: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  textoModal: {
    fontSize: 18,
    marginVertical: 6,
  },
  botonCerrar: {
    backgroundColor: '#1d5ca8',
    padding: 12,
    borderRadius: 6,
    marginTop: 20,
  },
  textoBoton: {
    color: '#ffffff',
    textAlign: 'center',
    fontSize: 17,
  },
});
