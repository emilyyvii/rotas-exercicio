import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { router } from "expo-router";

 
export default function Sobre() {
  return (
    <View style={styles.container}>
       <Image source={require('@/assets/imagens/katseye.png')} style={styles.img}/>
      <Text style={styles.title}>Sobre o grupo</Text>
      <Text style={styles.text}>Katseye é um grupo feminino global formado pela Hybe UMG e Geffen Records e baseado em Los Angeles. O grupo é composto por seis integrantes.
        Suas músicas é uma mistura a sonoridade pop ocidental com elementos de K-Pop, tendo um conceito de gênero Pop Global.
        As suas características incluem a diversidade cultural dos seus membros, a sua estética Y2K influenciada pela cultura pop dos anos 90 e 2000.
            </Text>
 
      <TouchableOpacity style={styles.button} onPress={() => router.back()}>
        <Text style={styles.textButton}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}
 
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fed5f0",
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginVertical: 10,
    color: "#000",
    textAlign: "center",
    marginBottom:12,
    marginTop: 15,
    fontStyle: 'italic',     
    fontFamily: 'serif',
  },
  textButton: {
    fontSize: 16,
    color: "#fff",
    fontStyle: 'italic',     
    fontFamily: 'serif',
  },
  button: {
    backgroundColor: "#000",
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 60,
  },
  text: {
    fontSize: 18,
    color: '#000',
    marginBottom: 16, 
    lineHeight: 28,
    fontStyle: 'normal',
    fontFamily: 'sans-serif',
  },
  img: {
    width: 250,
    height: 230,
    borderRadius:15,
  }
});
 