import { View, Text, StyleSheet, TouchableOpacity, FlatList, Image } from "react-native";
import { router } from "expo-router";
 
const loja = [
  { id: 1, nome: "Vinil - Beautiful Chaos", preco: "R$:280,00", imagem: require('@/assets/imagens/disco1.webp') },
  { id: 2, nome: "Vinil - (SIS) Soft is strong", preco: "R$:265,00", imagem: require('@/assets/imagens/disco2.webp') },
  { id: 3, nome: "Bastão de luz oficial", preco: "R$:470,50", imagem: require('@/assets/imagens/lightstick.webp') },
  { id: 4, nome: "Câmera Viewfinder in Seoul", preco: "R$:305,00", imagem: require('@/assets/imagens/camera.webp') },
  { id: 5, nome: "Camiseta Gabriela", preco: "R$:79,99", imagem: require('@/assets/imagens/camisa_gabriella.webp') },
];

 
export default function Loja() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Loja</Text>
      <FlatList
        data={loja}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}>
            <Image source={item.imagem} style={styles.image} />
            <Text style={styles.nome}>{item.nome}</Text>
            <Text style={styles.preco}>{item.preco}</Text>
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
    backgroundColor: "#000",
    padding: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginVertical: 10,
    color: "#fed5f0",
    textAlign: "center",
    marginBottom:12,
    marginTop: 15,
    fontStyle: 'italic',     
    fontFamily: 'serif',
  },
  card: {
    backgroundColor: "#000",
    padding: 15,
    marginBottom: 2,
    alignItems: "center",
    elevation: 3,
    shadowColor: '#000',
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
    color: "#fed5f0",
    textAlign: "center",
    fontStyle: 'normal',
    fontFamily: 'sans-serif',
  },
  preco: {
    fontSize: 16,
    color: "white",
    marginTop: 5,
    fontStyle: 'normal',
    fontFamily: 'sans-serif',
  },
  textButton: {
    fontSize: 16,
    color: "#000",
    fontStyle: 'italic',     
    fontFamily: 'serif',
  },
  button: {
    backgroundColor: "#fed5f0",
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 20,
  },
  text: {
    fontSize: 12,
    color: 'white',
    marginBottom: 16, 
    lineHeight: 24,
  }
});
 
 