import React, { useState } from "react";
import { View, Text, StyleSheet, SafeAreaView } from "react-native";
import BudgetProgress from "../components/BudgetProgress";
import { FAB } from "react-native-paper";
import AddExpenseModal from "../components/AddExpenseModal";

// import BudgetProgress from "../../components/BudgetProgress"; // Path sekarang ../components/

const HomeScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);

  const showModal = () => setModalVisible(true);
  const hideModal = () => setModalVisible(false);

  return (
    <SafeAreaView style={styles.wrapper}>
      <View style={styles.container}>
        <Text style={styles.title}>Dompetku</Text>
        <BudgetProgress />
        <Text>Jatah Hari Ini: Rp 50.000</Text>
        <Text>Pengeluaran: Rp 18.000</Text>
      </View>
      <FAB style={styles.fab} icon="plus" onPress={showModal} color="white" />
      <AddExpenseModal visible={modalVisible} onDismiss={hideModal} />
    </SafeAreaView>
  );
};

// ... (copy semua styles dari file HomeScreen.js lama ke sini) ...
const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  fab: {
    position: "absolute",
    margin: 16,
    right: 0,
    bottom: 0,
    backgroundColor: "#8BC34A",
  },
});

export default HomeScreen;
