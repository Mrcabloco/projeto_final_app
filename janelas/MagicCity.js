import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import mascara from '../css/estilo'; 

export default function MagicCity() {
  return (
    <ScrollView 
      style={mascara.paginaScroll}
      contentContainerStyle={mascara.paginaContainer}
    >
      <Text style={mascara.titulo}>Magic City</Text>

      <View style={mascara.caixa}>
        <Image 
          source={require('../img/magic1.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />

        <Text style={mascara.paragrafo}>
         Cercado pela Mata Atlântica, o Magic City é um dos complexos de lazer mais completos do Brasil. O local reúne um enorme parque aquático com piscinas de ondas e toboáguas radicais, além de atrações secas e hospedagem própria. É o destino definitivo para famílias que buscam diversão, adrenalina e contato com a natureza em um só lugar.
        </Text>
        
        <Image 
          source={require('../img/magic2.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />
      </View>
    </ScrollView>
  );
}