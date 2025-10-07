// App.js
import React, { useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";

export default function App() {
  const [cliente, setCliente] = useState("");
  const [hora, setHora] = useState("");
  const [agendamentos, setAgendamentos] = useState([]);

  const adicionarAgendamento = () => {
    if (cliente && hora) {
      const novoAgendamento = { id: Date.now().toString(), cliente, hora };
      setAgendamentos([...agendamentos, novoAgendamento]);
      setCliente("");
      setHora("");
    } else {
      alert("Preencha o nome e o horário!");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>💈 Barbearia Estilo e Honra</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do Cliente"
        value={cliente}
        onChangeText={setCliente}
      />

      <TextInput
        style={styles.input}
        placeholder="Horário (ex: 14:30)"
        value={hora}
        onChangeText={setHora}
      />

      <Button title="Agendar" onPress={adicionarAgendamento} />

      <FlatList
        data={agendamentos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.item}>
            {item.cliente} - {item.hora}
          </Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
    padding: 20,
  },
  titulo: {
    fontSize: 20,
    color: "#FFD700",
    textAlign: "center",
    marginVertical: 15,
  },
  input: {
    backgroundColor: "#fff",
    marginVertical: 5,
    padding: 10,
    borderRadius: 8,
  },
  item: {
    color: "#fff",
    marginTop: 10,
    backgroundColor: "#222",
    padding: 10,
    borderRadius: 8,
  },
});
