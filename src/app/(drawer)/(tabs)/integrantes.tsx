import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image } from "react-native";
import { router } from "expo-router";
 
const integrantes = [
  { id: 1, nome: "1ª Megan Skiendiel", funcao: "All-rounder", imagem: require('@/assets/imagens/megan.jpg') },
  { id: 2, nome: "2ª Sophia Laforteza", funcao: "Leader", imagem: require('@/assets/imagens/sophia.jpg') },
  { id: 3, nome: "3ª Daniela Avanzini", funcao: "Main dancer", imagem: require('@/assets/imagens/dani.jpg') },
  { id: 4, nome: "4ª Manon Bannerman", funcao: "Visual", imagem: require('@/assets/imagens/manon.jpg') },
  { id: 5, nome: "5ª Lara Raj", funcao: "Main vocalist", imagem: require('@/assets/imagens/lara.jpg') },
  { id: 6, nome: "6ª Yoonchae", funcao: "Maknae", imagem: require('@/assets/imagens/yoochae.jpg') },
];

 
export default function Integrantes() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Integrantes</Text>
      <FlatList
        data={integrantes}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}>
            <Image source={item.imagem} style={styles.image} />
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.funcao}>{item.funcao}</Text>
          </TouchableOpacity>
        )}
      />
 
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
  card: {
    backgroundColor: "#fed5f0",
    padding: 15,
    marginBottom: 2,
    alignItems: "center",
    elevation: 3,
    shadowColor: '#fed5f0',
  },
  image: {
    width: 150,
    height: 150,
    resizeMode: "contain",
    marginBottom: 10,
    borderRadius:15,
  },
  nome: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111",
    textAlign: "center",
    fontStyle: 'normal',
    fontFamily: 'sans-serif',
  },
  funcao: {
    fontSize: 16,
    color: "geen",
    marginTop: 5,
    fontStyle: 'normal',
    fontFamily: 'sans-serif',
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
    marginTop: 20,
  },

});
 