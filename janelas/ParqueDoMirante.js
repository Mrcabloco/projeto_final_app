import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import mascara from '../css/estilo'; 

export default function ParqueDoMirante() {
  return (
    <ScrollView 
      style={mascara.paginaScroll}
      contentContainerStyle={mascara.paginaContainer}
    >
      <Text style={mascara.titulo}>Parque do Mirante</Text>

      <View style={mascara.caixa}>
        <Image 
          source={require('../img/mirante1.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />

        <Text style={mascara.paragrafo}>
          O Parque do Mirante é o destino certo para quem deseja contemplar Suzano por uma nova perspectiva. Situado em uma região elevada, o local oferece uma vista panorâmica privilegiada da cidade e de sua natureza ao redor. É o cenário perfeito para apreciar um belo pôr do sol, tirar fotos incríveis e desfrutar de momentos de tranquilidade ao ar livre.
        </Text>
        
        <Image 
          source={require('../img/mirante2.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />
      </View>
    </ScrollView>
  );
}