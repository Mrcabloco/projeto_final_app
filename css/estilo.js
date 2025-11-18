import { StyleSheet } from 'react-native';

const mascara = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: '#F8F9FA', 
    padding: 16,
    justifyContent: 'center',
  },
  titulo: {
    margin: 20,
    fontSize: 26, 
    fontWeight: '800', 
    textAlign: 'center',
    color: '#DC3545', 
    textShadowColor: 'rgba(0, 0, 0, 0.1)', 
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },
  caixa: {
    width: '95%',
    maxWidth: 400, 
    backgroundColor: '#FFFFFF', 
    alignSelf: 'center',
    borderRadius: 15, 
    padding: 25, 
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.37,
    shadowRadius: 7.49,
    elevation: 12, 
  },
  entradas: {
    marginVertical: 10,
    backgroundColor: '#FFFFFF', 
    paddingHorizontal: 18,
    paddingVertical: 14, 
    fontSize: 17,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#007BFF', 
    color: '#343A40',
  },
  botao: {
    marginTop: 25,
    marginVertical: 10,
    paddingVertical: 16, 
    paddingHorizontal: 25,
    backgroundColor: '#007BFF', 
    borderRadius: 15, 
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.44,
    shadowRadius: 10.32,
    elevation: 16,
  },
  textoBotao: {
    fontSize: 18, 
    color: '#FFFFFF',
    fontWeight: 'bold',
    letterSpacing: 1.5, 
    textTransform: 'uppercase', 
  },
  paginaScroll: {
    flex: 1,
    backgroundColor: '#F8F9FA', 
  },
  paginaContainer: {
    paddingVertical: 30, 
    paddingHorizontal: 15, 
    alignItems: 'center',
  },
  imagem: {
    width: '100%',
    height: 250, 
    borderRadius: 15, 
    marginBottom: 20,
    backgroundColor: '#E9ECEF', 
    borderWidth: 1,
    borderColor: '#dee2e6'
  },
  paragrafo: {
    fontSize: 17, 
    lineHeight: 26, 
    color: '#495057', 
    marginVertical: 10,
    textAlign: 'justify'
  }
});

export default mascara;