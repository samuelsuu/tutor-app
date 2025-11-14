import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView } from 'react-native'
import React from 'react'
import Header from '@/components/Header'
import {
  Ionicons,
  MaterialCommunityIcons,
  FontAwesome5,
} from "@expo/vector-icons";
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from "expo-router";
import sp from "@/assets/images/sp.png";
import far from "@/assets/images/far-from-home.png"

const watchList = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#1E1E1E' }}>
      <ScrollView>
    <View>
      <Header title='Watch List'/>
       <TouchableOpacity onPress={() => router.push("/(others)/movieDetails")}>
                <View style={styles.list}>
                  <View>
                    <Image
                      source={sp}
                      style={{ width: 200, height: 200, borderRadius: 35 }}
                    />
                  </View>
                  <View style={{ marginTop: 20, gap: 13, marginHorizontal: 45 }}>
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

              <TouchableOpacity onPress={() => router.push("/(others)/movieDetails")}>
                <View style={styles.list}>
                  <View>
                    <Image
                      source={far}
                      style={{ width: 200, height: 200, borderRadius: 35 }}
                    />
                  </View>
                  <View style={{ marginTop: 20, gap: 13, marginHorizontal: 45 }}>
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
      </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default watchList

const styles = StyleSheet.create({
  list: {
    alignItems: "center",
    marginTop: 20,
    flexDirection: "row",
  },
  minFont:{
    color: "white",
    fontSize: 16,
  }
  
})