import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import mascara from '../css/estilo'; 

export default function FaculdadePiaget() {
  return (
    <ScrollView 
      style={mascara.paginaScroll}
      contentContainerStyle={mascara.paginaContainer}
    >
      <Text style={mascara.titulo}>Viveiro Municipal</Text>

      <View style={mascara.caixa}>
        <Image 
          source={require('../img/viveiro1.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />

        <Text style={mascara.paragrafo}>
          O Viveiro Municipal Tomoe Uemura é um verdadeiro cartão-postal que reforça a identidade de Suzano como a 'Cidade das Flores'. Além de produzir mudas para o paisagismo da cidade, o local encanta visitantes com suas estufas, túneis floridos e jardins temáticos. É um espaço de educação ambiental e lazer contemplativo, perfeito para tirar belas fotos e relaxar em meio à natureza.
        </Text>
        
        <Image 
          source={require('../img/viveiro2.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />
      </View>
    </ScrollView>
  );
}