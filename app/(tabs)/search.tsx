import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TextInput,
  Image,
  TouchableOpacity,
  Button,
} from "react-native";
import React from "react";
import {
  AntDesign,
  MaterialIcons,
  Ionicons,
  MaterialCommunityIcons,
  FontAwesome5,
} from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import Img from "@/assets/images/Search.png";
import sp from "@/assets/images/sp.png";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import { router } from "expo-router";

const search = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#1E1E1E" }}>
      <ScrollView>
        {/* header */}
        <Header title="Search" age={30}/>

        {/* search bar */}
        <SearchBar />

        <Button title="sam"/>

        {/* movie list */}
        <TouchableOpacity onPress={() => router.push("/(others)/movieDetails")}>
          <View style={styles.list}>
            <View>
              <Image
                source={sp}
                style={{ width: 250, height: 250, borderRadius: 30 }}
              />
            </View>
            <View style={{ marginTop: 20, gap: 13 }}>
              <Text style={{ color: "white", fontSize: 25, marginBottom: 15 }}>
                Spiderman
              </Text>
              <Text style={{ color: "#FF8700", fontSize: 16 }}>
                <Ionicons name="star-outline" size={24} color="#FF8700" /> 9.5
              </Text>
              <Text style={styles.minFont}>
                <MaterialCommunityIcons
                  name="ticket-confirmation-outline"
                  size={24}
                  color="white"
                />{" "}
                Action
              </Text>
              <Text style={styles.minFont}>
                <FontAwesome5 name="calendar" size={24} color="white" /> 2019
              </Text>
              <Text style={styles.minFont}>
                <Ionicons name="time-outline" size={24} color="white" /> 139
                minutes
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default search;

const styles = StyleSheet.create({
  minFont: {
    color: "white",
    fontSize: 16,
  },
  list: {
    flexDirection: "row",
    gap: 25,
    marginHorizontal: 40,
    marginVertical: 20,
  },
});
