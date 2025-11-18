import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import mascara from '../css/estilo'; 

export default function Cemiterio() {
  return (
    <ScrollView 
      style={mascara.paginaScroll}
      contentContainerStyle={mascara.paginaContainer}
    >
      <Text style={mascara.titulo}>Cemitério</Text>

      <View style={mascara.caixa}>
        <Image 
          source={require('../img/cemiterio1.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />

        <Text style={mascara.paragrafo}>
          O Cemitério São Sebastião é um local de memória e história viva de Suzano. Mais do que um espaço de descanso eterno, ele abriga os jazigos de famílias pioneiras e fundadores que ajudaram a construir a cidade, incluindo muitos imigrantes da colônia japonesa. É um ambiente de respeito, silêncio e reverência ao passado do município
        </Text>
        
        <Image 
          source={require('../img/cemiterio2.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />
      </View>
    </ScrollView>
  );
}