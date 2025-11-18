import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import mascara from '../css/estilo'; 

export default function FaculdadePiaget() {
  return (
    <ScrollView 
      style={mascara.paginaScroll}
      contentContainerStyle={mascara.paginaContainer}
    >
      <Text style={mascara.titulo}>Faculdade Piaget</Text>

      <View style={mascara.caixa}>
        <Image 
          source={require('../img/faculdade1.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />

        <Text style={mascara.paragrafo}>
          A Unipiaget (Centro Universitário Piaget) é uma referência em ensino superior no Alto Tietê. Com um campus moderno e arrojado no Jardim Imperador, a instituição oferece diversos cursos de graduação e pós-graduação. É um polo de conhecimento que impulsiona o desenvolvimento profissional e acadêmico de Suzano e cidades vizinhas.
        </Text>
        
        <Image 
          source={require('../img/faculdade2.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />
      </View>
    </ScrollView>
  );
}