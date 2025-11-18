import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import mascara from '../css/estilo'; 

export default function LagoaAzul() {
  return (
    <ScrollView 
      style={mascara.paginaScroll}
      contentContainerStyle={mascara.paginaContainer}
    >
      <Text style={mascara.titulo}>Lagoa Azul</Text>

      <View style={mascara.caixa}>
        <Image 
          source={require('../img/lagoa1.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />

        <Text style={mascara.paragrafo}>
          Localizada no distrito de Palmeiras, a Lagoa Azul é um dos cenários mais surpreendentes de Suzano. Formada em uma antiga pedreira, a lagoa ganhou fama pela coloração impressionante de suas águas e pelos imponentes paredões rochosos que a cercam. É um destino de beleza rústica, muito procurado por quem aprecia trilhas, contato com a natureza e paisagens fotogênicas.
        </Text>
        
        <Image 
          source={require('../img/lagoa2.jpeg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />
      </View>
    </ScrollView>
  );
}