import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'; 
import { createStackNavigator } from '@react-navigation/stack';


import ParqueMaxFeffer from './ParqueMaxFeffer';
import ShoppingSuzano from './ShoppingSuzano';
import LagoaAzul from './LagoaAzul';
import ViveiroMunicipal from './ViveiroMunicipal';
import EstacaoDeSuzano from './EstacaoDeSuzano';
import MagicCity from './MagicCity';
import TemploBudista from './TemploBudista';
import Cemiterio from './Cemiterio';
import ParqueDoMirante from './ParqueDoMirante';
import FaculdadePiaget from './FaculdadePiaget';



const Href = createStackNavigator();

function ListaDeOpcoes({ navigation }) {
  return (
    <ScrollView style={{flex: 1, padding: 20, backgroundColor: '#f0f0f0'}}>
      <Text style={{fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center'}}>
        O que você quer visitar?
      </Text>

      {}
      <BotaoMenu nome="Parque Max Feffer" acao={() => navigation.navigate('ParqueMaxFeffer')} />
      <BotaoMenu nome="Shopping Suzano" acao={() => navigation.navigate('ShoppingSuzano')} />
      <BotaoMenu nome="Lagoa Azul" acao={() => navigation.navigate('LagoaAzul')} />
      <BotaoMenu nome="Viveiro Municipal" acao={() => navigation.navigate('ViveiroMunicipal')} />
      <BotaoMenu nome="Estação de Suzano" acao={() => navigation.navigate('EstacaoDeSuzano')} />
      <BotaoMenu nome="Magic City" acao={() => navigation.navigate('MagicCity')} />
      <BotaoMenu nome="Templo Budista" acao={() => navigation.navigate('TemploBudista')} />
      <BotaoMenu nome="Cemitério" acao={() => navigation.navigate('Cemiterio')} />
      <BotaoMenu nome="Parque do Mirante" acao={() => navigation.navigate('ParqueDoMirante')} />
      <BotaoMenu nome="Faculdade Piaget" acao={() => navigation.navigate('FaculdadePiaget')} />
      
    </ScrollView>
  );
}


const BotaoMenu = ({ nome, acao }) => (
  <TouchableOpacity onPress={acao} style={estilos.botao}>
    <Text style={estilos.textoBotao}>{nome}</Text>
  </TouchableOpacity>
);


export default function Menu() {
  return (
      <Href.Navigator
        initialRouteName="Home" 
        screenOptions={{
          headerStyle: { backgroundColor: '#DC3545' },
          headerTintColor: '#0f0f0', 
          headerTitleStyle: { fontWeight: 'bold' },
          headerTitleAlign: 'center', 
        }}
      >
        {}
        <Href.Screen 
          name="Home" 
          component={ListaDeOpcoes} 
          options={{ title: 'Pontos Turísticos' }} 
        />

        {}
        <Href.Screen name="ParqueMaxFeffer" component={ParqueMaxFeffer} options={{ title: 'Parque MaxFeffer' }} />
        <Href.Screen name="ShoppingSuzano" component={ShoppingSuzano} options={{ title: 'Shopping Suzano' }} />
        <Href.Screen name="LagoaAzul" component={LagoaAzul} options={{ title: 'Lagoa Azul' }} />
        <Href.Screen name="ViveiroMunicipal" component={ViveiroMunicipal} options={{ title: 'Viveiro Municipal' }} />
        <Href.Screen name="EstacaoDeSuzano" component={EstacaoDeSuzano} options={{ title: 'Estação de Suzano' }} />
        <Href.Screen name="MagicCity" component={MagicCity} options={{ title: 'Magic City' }} />
        <Href.Screen name="TemploBudista" component={TemploBudista} options={{ title: 'Templo Budista' }} />
        <Href.Screen name="Cemiterio" component={Cemiterio} options={{ title: 'Cemitério' }} />
        <Href.Screen name="ParqueDoMirante" component={ParqueDoMirante} options={{ title: 'Parque do Mirante' }} />
        <Href.Screen name="FaculdadePiaget" component={FaculdadePiaget} options={{ title: 'Faculdade Piaget' }} />
        
      </Href.Navigator>
  );
}


const estilos = StyleSheet.create({
  botao: {
    backgroundColor: '#fff',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  textoBotao: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500'
  }
});