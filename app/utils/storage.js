import AsyncStorage from "@react-native-async-storage/async-storage";

const TRANSACTIONS_KEY = "transactions";

export const getTransactions = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(TRANSACTIONS_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error("Failed to get transactions", e);
    return [];
  }
};

export const saveTransaction = async (newTransaction) => {
  try {
    const existingTransactions = await getTransactions();

    const updatedTransactions = [...existingTransactions, newTransaction];

    const jsonValue = JSON.stringify(updatedTransactions);
    await AsyncStorage.setItem(TRANSACTIONS_KEY, jsonValue);

    console.log("Transaction saved successfully");
  } catch (e) {
    console.error("Failed to save transaction", e);
  }
};

export const deleteTransaction = async (idToDelete) => {
  try {
    // 1. Ambil semua transaksi yang ada
    const existingTransactions = await getTransactions();

    // 2. Buat array baru yang isinya semua transaksi KECUALI yang ID-nya cocok
    const updatedTransactions = existingTransactions.filter(
      (transaction) => transaction.id !== idToDelete
    );

    // 3. Simpan kembali array yang sudah diperbarui
    const jsonValue = JSON.stringify(updatedTransactions);
    await AsyncStorage.setItem(TRANSACTIONS_KEY, jsonValue);

    console.log("Transaction deleted successfully");
  } catch (e) {
    console.error("Failed to delete transaction", e);
  }
};
