import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image } from "react-native";
import { router } from "expo-router";
 
const integrantes = [
  { id: 1, nome: "Debut", ano: "2024", imagem: require('@/assets/imagens/capa_debut.jpg') },
  { id: 2, nome: "Touch", ano: "2024", imagem: require('@/assets/imagens/capa_touch.jpg') },
  { id: 3, nome: "Gameboy", ano: "2025", imagem: require('@/assets/imagens/capa_gameboy.jpg') },
  { id: 4, nome: "Gnarly", ano: "2025", imagem: require('@/assets/imagens/capa_gnarly.jpg') },
  { id: 5, nome: "Gabriela", ano: "2025", imagem: require('@/assets/imagens/capa_gabriela.jpg') },
  { id: 6, nome: "M.I.A", ano: "2025", imagem: require('@/assets/imagens/capa_m.i.a.png') },
  { id: 7, nome: "Monster High Fright Song", ano: "2025", imagem: require('@/assets/imagens/capa_monsterhigh.jpg') },
];

 
export default function Musicas() {
  return (
    <View style={styles.container}>
      
      <Text style={styles.title}>Músicas</Text>
      <FlatList
        data={integrantes}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}>
            <Image source={item.imagem} style={styles.image} />
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.ano}>{item.ano}</Text>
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
  },
  nome: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111",
    textAlign: "center",
    fontStyle: 'normal',
    fontFamily: 'sans-serif',
  },
  ano: {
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
  text: {
    fontSize: 16,
    color: '#000',
    marginBottom: 16, 
    lineHeight: 24,
  },
  img: {
    width: 20
  }
});
 