import React, { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert } from "react-native";
import { FontAwesome5, FontAwesome, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { NavigationContainer, useNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

const Stack = createNativeStackNavigator();


const Header = ({ title, showBack }: { title: string; showBack?: boolean }) => {
  const navigation = useNavigation<any>();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const menuItems = [
    { label: "Ghumante", screen: "Ghumante", icon: <FontAwesome name="home" size={20} color="#d81159" /> },
    { label: "Translate", screen: "Translate", icon: <FontAwesome5 name="language" size={20} color="#d81159" /> },
    { label: "Favorites", screen: "Favorites", icon: <FontAwesome name="heart" size={20} color="#d81159" /> },
    { label: "Map", screen: "Map", icon: <FontAwesome5 name="map-marked-alt" size={20} color="#d81159" /> },
    { label: "Emergency", screen: "Emergency", icon: <FontAwesome name="phone" size={20} color="#d81159" /> },
  ];

  return (
    <View>
      <View style={styles.header}>
        <View style={styles.logo}>
          <FontAwesome5 name="map-marker-alt" size={24} color="#ff8fab" />
          <Text style={styles.logoText}>{title}</Text>
        </View>

        <TouchableOpacity
          onPress={showBack ? () => navigation.goBack() : toggleMenu}
          style={styles.hamburger}
        >
          {showBack ? <Ionicons name="arrow-back" size={24} color="#ff8fab" /> : <FontAwesome name="bars" size={24} color="#ff8fab" />}
        </TouchableOpacity>
      </View>

      {!showBack && menuOpen && (
        <View style={styles.overlay}>
          <TouchableOpacity style={{ flex: 1 }} onPress={toggleMenu} />
        </View>
      )}

      {!showBack && (
        <View style={[styles.sideMenu, menuOpen ? { left: 0 } : { left: -250 }]}>
          <TouchableOpacity onPress={toggleMenu} style={styles.closeMenu}>
            <Ionicons name="close" size={28} color="#d81159" />
          </TouchableOpacity>

          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => {
                toggleMenu();
                navigation.navigate(item.screen);
              }}
            >
              {item.icon}
              <Text style={styles.menuText}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
};


const DashboardCard = ({ title, value, icon, color, onPress }: any) => (
  <TouchableOpacity style={[styles.card, { backgroundColor: color }]} onPress={onPress}>
    {icon}
    <Text style={styles.cardTitle}>{title}</Text>
    <Text style={styles.cardValue}>{value}</Text>
  </TouchableOpacity>
);


const Dashboard = ({ navigation }: any) => (
  <View style={{ flex: 1, backgroundColor: "#ffdde1" }}>
    <Header title="Ghumante Dashboard" />
    <ScrollView contentContainerStyle={styles.dashboard}>
      <Text style={styles.sectionTitle}>Dashboard</Text>

      <View style={styles.cardRow}>
        <DashboardCard
          title="Attractions"
          value="24 Places"
          color="#ffe5ec"
          icon={<FontAwesome5 name="map-marked-alt" size={32} color="#d81159" style={{ marginBottom: 8 }} />}
          onPress={() => navigation.navigate("Attractions")}
        />
        <DashboardCard
          title="Hotels"
          value="15 Hotels"
          color="#ffd6d6"
          icon={<FontAwesome5 name="hotel" size={32} color="#d81159" style={{ marginBottom: 8 }} />}
          onPress={() => navigation.navigate("Hotels")}
        />
      </View>

      <View style={styles.cardRow}>
        <DashboardCard
          title="Restaurants"
          value="32 Options"
          color="#ffe5d6"
          icon={<FontAwesome5 name="utensils" size={32} color="#d81159" style={{ marginBottom: 8 }} />}
          onPress={() => navigation.navigate("Restaurants")}
        />
        <DashboardCard
          title="Transport"
          value="5 Routes"
          color="#d6f0ff"
          icon={<FontAwesome5 name="bus" size={32} color="#d81159" style={{ marginBottom: 8 }} />}
          onPress={() => navigation.navigate("Transport")}
        />
      </View>

      <View style={styles.cardRow}>
        <DashboardCard
          title="Emergency Contacts"
          value="Police, Hospital, Fire"
          color="#d6ffd6"
          icon={<FontAwesome name="phone" size={32} color="#d81159" style={{ marginBottom: 8 }} />}
          onPress={() => navigation.navigate("Emergency")}
        />
      </View>

      <View style={styles.cardRow}>
        <DashboardCard
          title="Translate"
          value="Multiple Languages"
          color="#ffe0b2"
          icon={<MaterialIcons name="translate" size={32} color="#d81159" style={{ marginBottom: 8 }} />}
          onPress={() => navigation.navigate("Translate")}
        />
      </View>
    </ScrollView>
  </View>
);


const SimpleScreen = ({ title }: { title: string }) => (
  <View style={{ flex: 1, backgroundColor: "#ffdde1" }}>
    <Header title={title} showBack />
    <View style={styles.screenCenter}>
      <Text style={styles.screenText}>{title} Screen</Text>
    </View>
  </View>
);


const TranslateScreen = () => {
  const [text, setText] = useState("Hello!");
  const [language, setLanguage] = useState("Spanish");

  const handleTranslate = () => {
    Alert.alert("Translated!", `${text} ➡️ ${language} version`);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#ffdde1" }}>
      <Header title="Translate" showBack />
      <View style={styles.screenCenter}>
        <Text style={styles.screenText}>Translate Feature Coming Soon</Text>
        <TouchableOpacity
          style={[styles.card, { backgroundColor: "#ffd6d6", marginTop: 20 }]}
          onPress={handleTranslate}
        >
          <Text style={{ fontWeight: "700", fontSize: 18 }}>Translate "{text}" to {language}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};


export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Dashboard" component={Dashboard} />
        <Stack.Screen name="Attractions">{() => <SimpleScreen title="Attractions" />}</Stack.Screen>
        <Stack.Screen name="Hotels">{() => <SimpleScreen title="Hotels" />}</Stack.Screen>
        <Stack.Screen name="Restaurants">{() => <SimpleScreen title="Restaurants" />}</Stack.Screen>
        <Stack.Screen name="Transport">{() => <SimpleScreen title="Transport" />}</Stack.Screen>
        <Stack.Screen name="Emergency">{() => <SimpleScreen title="Emergency" />}</Stack.Screen>
        <Stack.Screen name="Translate" component={TranslateScreen} />
        <Stack.Screen name="Favorites">{() => <SimpleScreen title="Favorites" />}</Stack.Screen>
        <Stack.Screen name="Map">{() => <SimpleScreen title="Map" />}</Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}


const styles = StyleSheet.create({
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 16, backgroundColor: "skyblue" },
  logo: { flexDirection: "row", alignItems: "center", gap: 8 },
  logoText: { fontSize: 20, fontWeight: "700", color: "#d81159", marginLeft: 6 },
  hamburger: { padding: 8, backgroundColor: "plum", borderRadius: 30 },
  overlay: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "skyblue", opacity: 0.85, zIndex: 1 },
  sideMenu: { position: "absolute", top: 0, bottom: 0, left: -250, width: 250, backgroundColor: "#ffe5ec", padding: 16, zIndex: 2 },
  closeMenu: { marginBottom: 16 },
  menuItem: { flexDirection: "row", alignItems: "center", gap: 8, paddingVertical: 12 },
  menuText: { marginLeft: 8, fontWeight: "600", color: "#d81159" },
  dashboard: { flexGrow: 1, padding: 16 },
  sectionTitle: { fontSize: 24, fontWeight: "700", marginBottom: 16, color: "#d81159", textAlign: "center" },
  cardRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 16 },
  card: { flex: 1, padding: 16, borderRadius: 16, marginRight: 8, shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 3, alignItems: "center" },
  cardTitle: { fontSize: 16, fontWeight: "600", marginBottom: 4, color: "#d81159" },
  cardValue: { fontSize: 18, fontWeight: "700", color: "#222", textAlign: "center" },
  screenCenter: { flex: 1, justifyContent: "center", alignItems: "center", padding: 16 },
  screenText: { fontSize: 24, fontWeight: "700", color: "#d81159", textAlign: "center" }
});
