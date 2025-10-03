import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';

export default function Index(){
    function signin(){
        router.navigate('/(drawer)/(tabs)')
    }
    return(
        <View style={styles.container}>
            <Text style={styles.title}>KATSEYE</Text>
            <Image source={require('@/assets/imagens/logo.png')} style={styles.img}/>
           <TouchableOpacity style={styles.button} onPress={signin}>
            <Text style={styles.buttonText}>Ver sobre</Text>
           </TouchableOpacity>
        </View>

    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 32,
        backgroundColor: "#000",
    },
    title: {
        fontSize: 35,
        fontWeight: "bold",
        color: "#fff",
        bottom: 20,
        fontStyle: 'italic',     
        fontFamily: 'serif',
    },
    button: {
        backgroundColor: "#fed5f0",
        borderRadius: 10,
        paddingHorizontal: 32,
        paddingVertical: 10,
    },
    buttonText: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#000",
        fontStyle: 'italic',     
        fontFamily: 'serif',
    },
    img: {
        width: 280,
        height: 280
    }
})