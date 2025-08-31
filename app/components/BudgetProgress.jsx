import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { AnimatedCircularProgress } from "react-native-circular-progress";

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

const BudgetProgress = () => {
  // --- DATA CONTOH (Ganti dengan state dari aplikasi Anda) ---
  const jatahHarian = 50000;
  const pengeluaran = 18000;
  // --- END DATA CONTOH ---

  const sisaBudget = jatahHarian - pengeluaran;
  const fillPercentage = (sisaBudget / jatahHarian) * 100;

  return (
    <View style={styles.container}>
      <AnimatedCircularProgress
        size={280} // Diameter lingkaran
        width={12} // Ketebalan garis lingkaran
        fill={fillPercentage} // Persentase sisa budget (0-100)
        tintColor="#8BC34A" // Warna progress (hijau)
        backgroundColor="#e0e0e0" // Warna background progress (abu-abu)
        rotation={0} // Memulai progress dari atas
        lineCap="round" // Membuat ujung progress membulat
        padding={10} // Jarak antara progress dan konten di dalamnya
      >
        {(fill) => (
          <View style={styles.textContainer}>
            <Text style={styles.sisaLabel}>Sisa</Text>
            <Text style={styles.budgetText}>{formatRupiah(sisaBudget)}</Text>
          </View>
        )}
      </AnimatedCircularProgress>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
  },
  textContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  sisaLabel: {
    fontSize: 18,
    color: "#616161",
  },
  budgetText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#212121",
  },
});

export default BudgetProgress;
