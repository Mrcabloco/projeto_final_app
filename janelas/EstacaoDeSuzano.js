import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import mascara from '../css/estilo'; 

export default function EstacaoDeSuzano() {
  return (
    <ScrollView 
      style={mascara.paginaScroll}
      contentContainerStyle={mascara.paginaContainer}
    >
      <Text style={mascara.titulo}>Estação de Suzano</Text>

      <View style={mascara.caixa}>
        <Image 
          source={require('../img/estacao1.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />

        <Text style={mascara.paragrafo}>
          A Estação de Suzano é um marco de modernidade na infraestrutura da região. Integrante da Linha 11-Coral da CPTM, ela conecta o município à capital paulista e ao Alto Tietê com rapidez. Totalmente reconstruída, oferece acessibilidade completa, arquitetura arrojada e integração facilitada com o transporte rodoviário, sendo o coração da mobilidade urbana da cidade.
        </Text>
        
        <Image 
          source={require('../img/estacao2.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />
      </View>
    </ScrollView>
  );
}