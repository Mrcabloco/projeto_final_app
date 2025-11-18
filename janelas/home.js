import { View, Text, Button } from 'react-native';
import mascara from '../css/estilo';

export default function Home({ navigation }) {
  return (
    <View style={mascara.fundo}>
      <Text>Home</Text>

      {/* ERRO 1 (SINTAXE): A função inteira precisa estar dentro das chaves {}.
        Errado: onPress={()=>navigation.navigate}('Contatos')
        Certo:  onPress={() => navigation.navigate('Contatos')}
      */}
      <Button 
        title="Contatos" 
        onPress={() => navigation.navigate('Contatos')} 
      />

      {/* ERRO 2 (DIGITAÇÃO): É 'title', não 'tile'.
      */}
      <Button 
        title="Sobre" // <-- Corrigido de 'tile'
        onPress={() => navigation.navigate('Sobre')} 
      />

      <Button 
        title="Galeria de fotos" // <-- Corrigido de 'tile'
        // Lembre-se: 'GridFotos' deve ser o nome exato da rota (maiúsculas/minúsculas).
        onPress={() => navigation.navigate('GridFotos')} 
      />
    </View>
  );
}