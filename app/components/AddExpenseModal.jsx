import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { Modal, Portal, Text, Button, TextInput, IconButton } from "react-native-paper";
import { saveTransaction } from "../utils/storage";
import { Dropdown } from "react-native-element-dropdown"; // 1. Import Dropdown

const categories = [
  { label: "Makanan", value: "Makanan" },
  { label: "Transportasi", value: "Transportasi" },
  { label: "Hiburan", value: "Hiburan" },
  { label: "Belanja", value: "Belanja" },
  { label: "Lainnya", value: "Lainnya" },
];

const AddExpenseModal = ({ visible, onDismiss }) => {
  const [jumlah, setJumlah] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [category, setCategory] = useState(null); // 3. State untuk menyimpan kategori terpilih
  const [isFocus, setIsFocus] = useState(false); // State untuk styling saat dropdown aktif

  const handleTambah = async () => {
    if (!jumlah || !deskripsi) {
      alert("Jumlah dan Deskripsi harus diisi!");
      return;
    }
    console.log("Jumlah:", jumlah);
    console.log("Deskripsi:", deskripsi);

    const newTransaction = {
      id: new Date().getTime().toString(),
      deskripsi,
      jumlah: parseInt(jumlah, 10),
      tanggal: new Date().toLocaleDateString(),
      waktu: new Date().toLocaleTimeString(),
      kategori: category,
    };

    await saveTransaction(newTransaction);
    console.log("aksdjh");

    setJumlah("");
    setDeskripsi("");
    setCategory(null);
    if (onDismiss) onDismiss();
    // onDismiss();
  };
  // Fungsi untuk format input jumlah menjadi Rupiah
  const formatInputRupiah = (text) => {
    const cleanNumber = text.replace(/[^0-9]/g, "");
    if (cleanNumber) {
      const formatted = new Intl.NumberFormat("id-ID").format(cleanNumber);
      return `Rp ${formatted}`;
    }
    return "";
  };

  return (
    <Portal>
      <Modal visible={visible} onDismiss={onDismiss} contentContainerStyle={styles.modalContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Tambah Pengeluaran</Text>
          <IconButton icon="close" size={24} onPress={onDismiss} style={styles.closeButton} />
        </View>

        <TextInput
          label="Jumlah"
          mode="outlined"
          value={jumlah}
          onChangeText={(text) => setJumlah(formatInputRupiah(text))}
          keyboardType="numeric"
          placeholder="Rp 0"
          style={styles.input}
        />
        <TextInput
          label="Deskripsi"
          mode="outlined"
          value={deskripsi}
          onChangeText={setDeskripsi}
          placeholder="Contoh: Makan siang"
          style={styles.input}
        />

        {/* Placeholder untuk Kategori Dropdown */}
        <Dropdown
          style={[styles.dropdown, isFocus && { borderColor: "#8BC34A" }]}
          placeholderStyle={styles.placeholderStyle}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          data={categories}
          maxHeight={300}
          labelField="label"
          valueField="value"
          placeholder={!isFocus ? "Pilih Kategori" : "..."}
          searchPlaceholder="Cari..."
          value={category}
          onFocus={() => setIsFocus(true)}
          onBlur={() => setIsFocus(false)}
          onChange={(item) => {
            setCategory(item.value);
            setIsFocus(false);
          }}
        />

        <View style={styles.buttonContainer}>
          <Button
            mode="outlined"
            onPress={onDismiss}
            style={styles.button}
            labelStyle={styles.buttonLabelOutlined}
            theme={{ colors: { primary: "#8BC34A" } }} // Warna border
          >
            Batal
          </Button>
          <Button
            mode="contained"
            onPress={handleTambah}
            style={[styles.button, styles.addButton]}
            labelStyle={styles.buttonLabelContained}
          >
            Tambah
          </Button>
        </View>
      </Modal>
    </Portal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    backgroundColor: "white",
    padding: 20,
    margin: 20,
    borderRadius: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  closeButton: {
    margin: -8, // Mengatur posisi agar lebih pas
  },
  input: {
    marginBottom: 15,
  },
  categoryContainer: {
    marginBottom: 25,
  },
  categoryLabel: {
    fontSize: 12,
    color: "#666",
    marginBottom: 4,
    marginLeft: 12,
  },
  categoryBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#79747E",
    borderRadius: 4,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 8,
  },
  addButton: {
    backgroundColor: "#8BC34A",
  },
  buttonLabelOutlined: {
    color: "#8BC34A",
  },
  buttonLabelContained: {
    color: "#ffffff",
  },
  dropdown: {
    height: 50,
    borderColor: "gray",
    borderWidth: 0.8,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
});

export default AddExpenseModal;
