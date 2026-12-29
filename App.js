import React, { useState } from "react";
import { SafeAreaView, ScrollView, View, Text, TextInput, TouchableOpacity, StyleSheet, StatusBar } from "react-native";

const vehicles = [
  { id: "car", icon: "🚘", en: "Car", bn: "কার", price: "৳ ১৮০+" },
  { id: "bike", icon: "🏍️", en: "Bike", bn: "বাইক", price: "৳ ৬০+" },
  { id: "cng", icon: "🛺", en: "CNG", bn: "সিএনজি", price: "৳ ১২০+" }
];

export default function App() {
  const [bangla, setBangla] = useState(false);
  const [vehicle, setVehicle] = useState("bike");
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [payment, setPayment] = useState("Cash");
  const [requested, setRequested] = useState(false);
  const t = (en, bn) => bangla ? bn : en;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F9FC" />
      <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View>
            <Text style={styles.logo}>RYDORA<Text style={styles.dot}>.</Text></Text>
            <Text style={styles.tagline}>{t("Move freely. Arrive happy.", "স্বাচ্ছন্দ্যে চলুন, আনন্দে পৌঁছান।")}</Text>
          </View>
          <TouchableOpacity style={styles.lang} onPress={() => setBangla(!bangla)}>
            <Text style={styles.langText}>{bangla ? "EN" : "বাংলা"}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.hero}>
          <Text style={styles.eyebrow}>{t("YOUR CITY, YOUR RIDE", "আপনার শহর, আপনার যাত্রা")}</Text>
          <Text style={styles.heroTitle}>{t("Where are you", "কোথায়") + "\n" + t("going today?", "যাবেন আজ?")}</Text>
          <Text style={styles.heroSub}>{t("A simpler way to get around.", "যাতায়াতের আরও সহজ উপায়।")}</Text>
          <View style={styles.routeCard}>
            <View style={styles.routeLine}>
              <View style={styles.pickDot} />
              <TextInput value={pickup} onChangeText={setPickup} placeholder={t("Pickup location", "যেখান থেকে উঠবেন")} placeholderTextColor="#8B95A5" style={styles.routeInput} />
            </View>
            <View style={styles.routeDivider} />
            <View style={styles.routeLine}>
              <View style={styles.dropPin}><View style={styles.dropPinInner} /></View>
              <TextInput value={destination} onChangeText={setDestination} placeholder={t("Where to?", "গন্তব্য কোথায়?")} placeholderTextColor="#8B95A5" style={styles.routeInput} />
            </View>
          </View>
        </View>

        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>{t("Choose your ride", "যানবাহন বেছে নিন")}</Text>
          <Text style={styles.sectionHint}>{t("Available options", "যে অপশনগুলো আছে")}</Text>
        </View>
        <View style={styles.vehicleRow}>
          {vehicles.map(v => (
            <TouchableOpacity key={v.id} onPress={() => { setVehicle(v.id); setRequested(false); }} style={[styles.vehicle, vehicle === v.id && styles.vehicleSelected]}>
              <Text style={styles.vehicleIcon}>{v.icon}</Text>
              <Text style={[styles.vehicleName, vehicle === v.id && styles.selectedText]}>{bangla ? v.bn : v.en}</Text>
              <Text style={styles.vehiclePrice}>{v.price}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>{t("Payment method", "পেমেন্ট পদ্ধতি")}</Text>
        </View>
        <View style={styles.paymentRow}>
          {["Cash", "bKash", "Nagad", "Card"].map(p => (
            <TouchableOpacity key={p} onPress={() => setPayment(p)} style={[styles.payment, payment === p && styles.paymentSelected]}>
              <Text style={[styles.paymentText, payment === p && styles.selectedText]}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.bookButton} onPress={() => setRequested(true)}>
          <Text style={styles.bookText}>{t("Find a ride", "রাইড খুঁজুন")} <Text style={styles.arrow}>→</Text></Text>
        </TouchableOpacity>
        {requested && (
          <View style={styles.notice}>
            <Text style={styles.noticeTitle}>{t("Prototype preview", "প্রোটোটাইপ প্রিভিউ")}</Text>
            <Text style={styles.noticeText}>{t("Your selections are saved on this screen only. Live driver matching and payments are not connected yet.", "আপনার নির্বাচন শুধু এই স্ক্রিনে দেখানো হচ্ছে। লাইভ ড্রাইভার খোঁজা ও পেমেন্ট এখনো যুক্ত হয়নি।")}</Text>
          </View>
        )}
        <Text style={styles.footer}>{t("RYDORA • A ride experience in progress", "RYDORA • যাত্রার নতুন অভিজ্ঞতা তৈরি হচ্ছে")}</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F7F9FC" },
  page: { padding: 22, paddingBottom: 34 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 28, marginTop: 8 },
  logo: { fontSize: 27, fontWeight: "900", letterSpacing: 1.5, color: "#101C2C" },
  dot: { color: "#17B978" },
  tagline: { color: "#7B8796", fontSize: 11, marginTop: 2 },
  lang: { backgroundColor: "#E8F7F0", borderRadius: 12, paddingVertical: 10, paddingHorizontal: 14 },
  langText: { color: "#078A56", fontWeight: "800" },
  hero: { backgroundColor: "#10283B", borderRadius: 24, padding: 22, paddingTop: 24, marginBottom: 25 },
  eyebrow: { color: "#7BE0B4", fontSize: 10, fontWeight: "800", letterSpacing: 2 },
  heroTitle: { color: "#FFFFFF", fontSize: 32, fontWeight: "900", lineHeight: 37, marginTop: 12 },
  heroSub: { color: "#B6C6D2", fontSize: 13, marginTop: 8, marginBottom: 20 },
  routeCard: { backgroundColor: "#FFFFFF", borderRadius: 16, paddingHorizontal: 15, paddingVertical: 6 },
  routeLine: { flexDirection: "row", alignItems: "center", minHeight: 52 },
  pickDot: { width: 11, height: 11, borderRadius: 6, backgroundColor: "#17B978", marginRight: 13 },
  dropPin: { width: 11, height: 11, borderRadius: 6, borderWidth: 2, borderColor: "#F39B45", marginRight: 13, alignItems: "center", justifyContent: "center" },
  dropPinInner: { width: 3, height: 3, borderRadius: 2, backgroundColor: "#F39B45" },
  routeInput: { flex: 1, color: "#17283A", fontSize: 14, paddingVertical: 12 },
  routeDivider: { height: 1, backgroundColor: "#E9EEF2", marginLeft: 24 },
  sectionHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  sectionTitle: { color: "#17283A", fontWeight: "800", fontSize: 17 },
  sectionHint: { color: "#8995A3", fontSize: 11 },
  vehicleRow: { flexDirection: "row", gap: 10, marginBottom: 24 },
  vehicle: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 16, paddingVertical: 14, alignItems: "center", borderWidth: 1.5, borderColor: "#EDF1F4" },
  vehicleSelected: { borderColor: "#17B978", backgroundColor: "#EFFBF5" },
  vehicleIcon: { fontSize: 27, marginBottom: 7 },
  vehicleName: { color: "#26394B", fontSize: 13, fontWeight: "800" },
  vehiclePrice: { color: "#8995A3", fontSize: 10, marginTop: 5 },
  selectedText: { color: "#078A56" },
  paymentRow: { flexDirection: "row", gap: 8, marginBottom: 22 },
  payment: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 11, paddingVertical: 13, alignItems: "center", borderWidth: 1, borderColor: "#EDF1F4" },
  paymentSelected: { backgroundColor: "#EFFBF5", borderColor: "#17B978" },
  paymentText: { color: "#526273", fontSize: 11, fontWeight: "800" },
  bookButton: { backgroundColor: "#17B978", borderRadius: 15, paddingVertical: 17, alignItems: "center", shadowColor: "#17B978", shadowOpacity: 0.2, shadowRadius: 10, elevation: 3 },
  bookText: { color: "#FFFFFF", fontSize: 16, fontWeight: "900" },
  arrow: { fontSize: 19 },
  notice: { backgroundColor: "#FFF8E8", borderRadius: 12, padding: 14, marginTop: 14, borderWidth: 1, borderColor: "#F4E4BD" },
  noticeTitle: { color: "#8B5A13", fontWeight: "900", marginBottom: 4 },
  noticeText: { color: "#765B30", fontSize: 12, lineHeight: 18 },
  footer: { textAlign: "center", color: "#9AA5B1", fontSize: 10, marginTop: 26 }
});
