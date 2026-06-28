import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, TextInput, Button } from 'react-native';
import {useState} from 'react';
import { vantagem, porcentagem, ResultCard} from './myBiblio.js';

export default function App() {
  const imagem = require("./assets/ipiranga.jpg");
  const [etanol, setEtanol] = useState();
  const [gasolina, setGasolina] = useState();
  const [resultado, setResultado] = useState();
  const [resultado2, setResultado2] = useState();

  return (
    <View style={s.container}>

      {/*======================= CABEÇALHO ======================= */}
      <View style={s.main}>
        <Text style={s.titulo}>
          <Text style={s.bold}>ETANOL</Text>  ou  <Text style={s.bold}>GASOLINA</Text>
        </Text>
      </View>
      
      {/*========================= LOGO ========================== */}
      <View style={s.postos}>
        <Image style={s.imagem} source={imagem}/>
        <View style={s.texto}>
          <Text style={[s.texto, s.bold]}>Posto Ipiranga</Text>
        </View>
      </View>

      {/*========================= GASOLINA ======================== */}
      <View>
        <Text style={s.preco1}>Preço da gasolina:</Text>
        <TextInput
          style={s.input}
          placeholder='          digite o preço aqui'
          placeholderTextColor='#707070'
          value={gasolina}
          onChangeText={setGasolina}
        />
      </View>

      {/*========================= ETANOL ======================== */}
      <View>
        <Text style={s.preco2}>Preço do etanol:</Text>
        <TextInput
          style={s.input}
          placeholder='          digite o preço aqui'
          placeholderTextColor='#707070'
          value={etanol}
          onChangeText={setEtanol}
        />
      </View>

      <View style={s.botao}>
        <Button
          title='CALCULAR VANTAGEM'
          color={'#005099'}
          onPress={() => {
            setResultado(vantagem(parseFloat(gasolina), parseFloat(etanol)));
            setResultado2(porcentagem(parseFloat(gasolina), parseFloat(etanol)));
          }}
        />
      </View>
      
      <ResultCard result1={resultado} result2={resultado2}/>

    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
  },
  main:{
    flex: 1,
    backgroundColor: '#005099',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    maxHeight: 64,
    marginBottom: 30,
  },
  titulo:{
    color: '#fff',
    fontSize: 24,
  },
  bold:{
    fontWeight: 'bold',
  },
  preco1:{
    marginTop: 40,
    marginBottom: 5,
  },
  preco2:{
    marginTop: 20,
    marginBottom: 5,
  },
  imagem:{
    width: 50,
    height: 50,
    marginTop: 60,
    marginBottom: 5,
    borderRadius: 10,
  },
  postos:{
    flex: 1,
    width: '80%',
    maxHeight: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  texto:{
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
    marginTop: 25,
    marginBottom: 50,
    fontSize: 16,
  },
  input:{
    height: 30,
    width: 200,
    backgroundColor: '#eaeaea',
    borderRadius: 5,
  },
  botao:{
    marginTop: 20,
  },
  vantagem:{
    flex: 1,
    width: 200,
    maxHeight: 30,
    marginTop: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
  },
  vantagemText:{
    color: '#505070',
  },
  texto2:{
    marginTop: 20,
  },
  texto3:{
    marginTop: 3,
  }
});
