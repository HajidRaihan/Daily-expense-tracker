import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Alert,
  TouchableOpacity,
} from "react-native";
import { Card, IconButton } from "react-native-paper";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { deleteTransaction, getTransactions } from "../utils/storage";
import { useFocusEffect } from "expo-router";

// --- DATA CONTOH (Ganti dengan data dari state atau AsyncStorage) ---
// const transactions = [
//   {
//     id: "1",
//     deskripsi: "Makan siang",
//     jumlah: 15000,
//     tanggal: "31 Des",
//     waktu: "12.30",
//     kategori: "Makanan",
//   },
//   {
//     id: "2",
//     deskripsi: "Parkir motor",
//     jumlah: 3000,
//     tanggal: "31 Des",
//     waktu: "09.15",
//     kategori: "Transportasi",
//   },
//   {
//     id: "3",
//     deskripsi: "Kopi susu",
//     jumlah: 18000,
//     tanggal: "30 Des",
//     waktu: "15.45",
//     kategori: "Makanan",
//   },
// ];

// const totalPengeluaran = transactions.reduce((sum, item) => sum + item.jumlah, 0);
// --- END DATA CONTOH ---

// Fungsi helper untuk format Rupiah
const formatRupiah = (angka) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  })
    .format(angka)
    .replace("Rp", "Rp ");
};

// Komponen Card untuk setiap item transaksi
const TransactionCard = ({ item, onDelete }) => {
  const showDeleteConfirmDialog = () => {
    return Alert.alert(
      "Hapus Transaksi",
      `Apakah Anda yakin ingin menghapus "${item.deskripsi}"?`,
      [
        // Tombol "Tidak"
        {
          text: "Tidak",
        },
        // Tombol "Ya"
        {
          text: "Ya, Hapus",
          onPress: () => {
            onDelete(item.id); // Panggil fungsi onDelete dari parent
          },
          style: "destructive", // Memberi warna merah pada tombol (iOS)
        },
      ]
    );
  };
  return (
    <Card style={styles.card}>
      <Card.Content style={styles.cardContent}>
        <View style={styles.detailsContainer}>
          <Text style={styles.deskripsi}>{item.deskripsi}</Text>
          <View style={styles.metadata}>
            <Icon name="calendar-blank-outline" size={14} color="#888" />
            <Text style={styles.metadataText}>
              {item.tanggal}, {item.waktu}
            </Text>
            <Text style={styles.metadataSeparator}>•</Text>
            <Text style={styles.metadataText}>{item.kategori}</Text>
          </View>
        </View>
        <View style={styles.amountContainer}>
          <Text style={styles.jumlah}>{formatRupiah(item.jumlah)}</Text>
          {/* Tombol hapus (IconButton) */}
          <IconButton
            icon="trash-can-outline"
            iconColor="#E53935" // Warna ikon merah
            size={20}
            onPress={showDeleteConfirmDialog}
            style={styles.deleteButton}
          />
        </View>
      </Card.Content>
    </Card>
  );
};

const RiwayatScreen = () => {
  const [transactions, setTransactions] = useState([]);

  const loadData = async () => {
    const data = await getTransactions();
    setTransactions(data);
  };

  const handleDelete = async (id) => {
    await deleteTransaction(id); // Hapus dari AsyncStorage
    loadData(); // Muat ulang data untuk memperbarui UI
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  const totalPengeluaran = transactions.reduce((sum, item) => sum + item.jumlah, 0);
  return (
    <SafeAreaView style={styles.wrapper}>
      <View style={styles.header}>
        {/* <Text style={styles.title}>Dompet Dinamis</Text> */}
        <Text style={styles.subtitle}>Riwayat Pengeluaran</Text>
      </View>

      {/* Card untuk Total Pengeluaran */}
      <Card style={[styles.card, styles.totalCard]}>
        <Card.Content style={styles.cardContent}>
          <Text style={styles.totalText}>Total Pengeluaran Hari Ini</Text>
          <Text style={styles.totalJumlah}>{formatRupiah(totalPengeluaran)}</Text>
        </Card.Content>
      </Card>

      <FlatList
        data={transactions}
        // Kirim fungsi handleDelete sebagai prop onDelete ke setiap kartu
        renderItem={({ item }) => <TransactionCard item={item} onDelete={handleDelete} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={<Text style={styles.emptyText}>Belum ada transaksi.</Text>}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    paddingTop: 20,
  },
  header: {
    padding: 20,
    alignItems: "center",
  },
  title: { fontSize: 22, fontWeight: "bold" },
  subtitle: { fontSize: 18, color: "#444", marginTop: 4 },
  listContainer: {
    paddingHorizontal: 16,
  },
  card: {
    marginBottom: 12,
    borderRadius: 12,
    elevation: 2, // Shadow for Android
    shadowColor: "#000", // Shadow for iOS
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  totalCard: {
    backgroundColor: "#E8F5E9", // Warna hijau muda
  },
  cardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  deskripsi: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 8,
  },
  jumlah: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  metadata: {
    flexDirection: "row",
    alignItems: "center",
  },
  metadataText: {
    fontSize: 12,
    color: "#888",
    marginLeft: 4,
  },
  metadataSeparator: {
    marginHorizontal: 8,
    color: "#888",
  },
  totalText: {
    fontSize: 14,
    color: "#388E3C", // Hijau tua
  },
  totalJumlah: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#388E3C",
  },
});

export default RiwayatScreen;
