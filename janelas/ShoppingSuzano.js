import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import mascara from '../css/estilo'; 

export default function ShoppingSuzano() {
  return (
    <ScrollView 
      style={mascara.paginaScroll}
      contentContainerStyle={mascara.paginaContainer}
    >
      <Text style={mascara.titulo}>Shopping Suzano</Text>

      <View style={mascara.caixa}>
        <Image 
          source={require('../img/shopping1.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />

        <Text style={mascara.paragrafo}>
          O Suzano Shopping é o principal centro de compras e lazer da cidade. Com um ambiente moderno e acolhedor, oferece um mix completo de lojas que reúne grandes marcas nacionais e opções exclusivas. Além das compras, o shopping conta com uma ampla praça de alimentação e o cinema Centerplex, sendo o destino perfeito para entretenimento em família e encontros com amigos.
        </Text>
        
        <Image 
          source={require('../img/shopping2.jpg')} 
          style={mascara.imagem}
          resizeMode="cover"
        />
      </View>
    </ScrollView>
  );
}