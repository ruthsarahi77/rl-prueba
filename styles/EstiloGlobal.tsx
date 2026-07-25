import { StyleSheet } from 'react-native';

export const estiloGlobal = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#ffffff',
    padding: 20,
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
  },
  input: {
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#777',
    backgroundColor: '#ffffff',
    marginVertical: 7,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 5,
  },
  boton: {
    marginTop: 15,
  },
  textoEnlace: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 20,
    textDecorationLine: 'underline',
  },
  seccion: {
    borderWidth: 1,
    borderColor: '#dddddd',
    borderRadius: 8,
    padding: 15,
    marginVertical: 10,
    backgroundColor: '#fafafa',
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  texto: {
    fontSize: 16,
    marginVertical: 4,
  },
});
