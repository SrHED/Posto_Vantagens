import { StyleSheet, Text, View} from 'react-native';
export function vantagem(x,y){
    if(x*0.7<y){
        return('GASOLINA');
    }else{
        return('ETANOL');
    }
}
export function porcentagem(x,y){
    return((y*100)/x);
}
export function ResultCard({result1,result2}){
    return(
        <View style={s.container}>
            <View style={s.texto2}>
                <Text>Abasteça com: <Text style={s.bold}>{result1}</Text></Text>
            </View>
            
            <View style={s.vantagem}>
                <Text style={s.vantagemText}>O etanol está custando <Text style={s.bold}>{result2}%</Text></Text>
                <Text style={s.vantagemText}>em relação à gasolina</Text>
            </View>
        </View>
        
    );
}
const s = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
        alignItems: 'center',
    },
    bold:{
        fontWeight: 'bold',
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
});
