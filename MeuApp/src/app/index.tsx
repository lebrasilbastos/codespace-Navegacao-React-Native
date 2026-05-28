import { View, Text, Button } from "react-native";
import { router } from "expo-router";

export default function Home() {
  return (
    <View>
      <Text>Tela Home</Text>

      <Button
        title="Ir para Perfil"
        onPress={() => router.push("/perfil")}
      />

      <Button
        title="Ir para Configurações"
        onPress={() => router.push("/configuracoes")}
      />
    </View>
  );
}