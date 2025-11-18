import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import mascara from '../css/estilo'; 

export default function ParqueMaxFeffer() {
  return (
    <ScrollView 
      style={mascara.paginaScroll}
      contentContainerStyle={mascara.paginaContainer}
    >
      <Text style={mascara.titulo}>Parque Max Feffer</Text>

      <View style={mascara.caixa}>
        <Image 
          source={require('../img/maxfeffer1.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />

        <Text style={mascara.paragrafo}>
          O Parque Max Feffer é o principal cartão-postal de lazer em Suzano. Com uma vasta área verde, o local é perfeito para a prática de esportes e passeios em família. O complexo conta com o Pavilhão da Cultura Afro-Brasileira Zumbi dos Palmares, pista de skate, ciclovia, quadras poliesportivas e uma arena multiuso. É o ponto de encontro ideal para quem busca qualidade de vida e cultura na cidade.
        </Text>
        
        <Image 
          source={require('../img/maxfeffer2.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />
      </View>
    </ScrollView>
  );
}