import{NavigationContainer} from
'@react-navigation/native';

import{createStackNavigator} from
'@react-navigation/stack';

import TelaLogin from './janelas/telalogin';
import Menu from './janelas/menu';

const Href = createStackNavigator();

export default function App(){
  return(
    <NavigationContainer>
      <Href.Navigator initialRouteName="TelaLogin">
        <Href.Screen name="Menu" component={Menu}/>
        <Href.Screen name="TelaLogin" component={TelaLogin} options={{headerShown:false}}/>
      </Href.Navigator>
    </NavigationContainer>
  );
}