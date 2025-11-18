import {View, Text, Button,TextInput} from 'react-native';

import {useState} from 'react';

import mascara from '../css/estilo';

export default function TelaLogin({navigation}){
  const[email,setEmail] = useState();
  const[senha,setSenha] = useState();

 function Entrar(){
  if(email != "" && senha != ""){
    navigation.navigate("Menu");
  } else {
    alert("Por favor, preencha os campos!");
  }
}

  return(
    <View style={mascara.fundo}>
      <Text style={mascara.titulo}>Identifique-se 
      para conhecer Suzano</Text>

      <View style={mascara.caixa}>

      <TextInput style={mascara.entradas} placeholder="Digite seu nome" 
      value={email} onChangeText={setEmail}/>

      <TextInput style={mascara.entradas} placeholder="Onde você mora?"
      value={senha} onChangeText={setSenha} />
      <Button title="Entrar" onPress={Entrar}/>

      </View>
      
    </View>
  );
}