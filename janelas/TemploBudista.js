import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import mascara from '../css/estilo'; 

export default function MagicCity() {
  return (
    <ScrollView 
      style={mascara.paginaScroll}
      contentContainerStyle={mascara.paginaContainer}
    >
      <Text style={mascara.titulo}>Templo Budista</Text>

      <View style={mascara.caixa}>
        <Image 
          source={require('../img/templo1.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />

        <Text style={mascara.paragrafo}>
          O Templo Jomyoji (Nambei Shingonshu Daigozan Jomyoji) é um verdadeiro refúgio espiritual em Suzano. Localizado no distrito de Palmeiras, o templo encanta pela arquitetura tradicional japonesa e por suas imponentes estátuas budistas. É um espaço de silêncio e contemplação, ideal para quem busca paz interior e deseja conhecer mais sobre a rica cultura nipo-brasileira.
        </Text>
        
        <Image 
          source={require('../img/templo2.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />
      </View>
    </ScrollView>
  );
}