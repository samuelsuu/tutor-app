import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import { router } from "expo-router";

export default function MovieDetail() {
  const [activeTab, setActiveTab] = useState("Reviews");

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header Image */}
      <View style={styles.headerContainer}>
        <Image
          source={{
            uri: "https://m.media-amazon.com/images/M/MV5BMTk0NzYyMjQtMDUxNC00ZTdlLWJlZTctNjcwOTRkMWI0N2ZhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
          }}
          style={styles.bannerImage}
        />

        {/* Top Bar */}
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity>
            <Feather name="bookmark" size={22} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Movie Info */}
      <View style={styles.infoContainer}>
        <Image
          source={{
            uri: "https://upload.wikimedia.org/wikipedia/en/0/00/Spider-Man_No_Way_Home_poster.jpg",
          }}
          style={styles.poster}
        />

        <View style={{ flex: 1, marginLeft: 14 }}>
          <Text style={styles.title}>Spiderman No Way Home</Text>

          <View style={styles.metaRow}>
            <Ionicons name="calendar-outline" size={14} color="#aaa" />
            <Text style={styles.metaText}>2021</Text>

            <Ionicons name="time-outline" size={14} color="#aaa" style={{ marginLeft: 10 }} />
            <Text style={styles.metaText}>148 Minutes</Text>

            <Ionicons name="film-outline" size={14} color="#aaa" style={{ marginLeft: 10 }} />
            <Text style={styles.metaText}>Action</Text>
          </View>
        </View>

        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>9.5</Text>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        {["About Movie", "Reviews", "Cast"].map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.tabButton,
              activeTab === tab && styles.activeTabButton,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      <View style={styles.tabContent}>
        {activeTab === "Reviews" && (
          <>
            {[1, 2].map((_, index) => (
              <View key={index} style={styles.reviewCard}>
                <Image
                  source={{
                    uri: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
                  }}
                  style={styles.avatar}
                />
                <View style={{ flex: 1 }}>
                  <Text style={styles.reviewerName}>Iqbal Shafiq Rozaan</Text>
                  <Text style={styles.reviewText}>
                    From DC Comics comes the Suicide Squad, an antihero team of
                    incarcerated supervillains who act as deniable assets for
                    the United States government.
                  </Text>
                </View>
                <Text style={styles.reviewScore}>6.3</Text>
              </View>
            ))}
          </>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0D0D",
  },
  headerContainer: {
    position: "relative",
  },
  bannerImage: {
    width: "100%",
    height: 220,
  },
  topBar: {
    position: "absolute",
    top: 40,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  infoContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 16,
  },
  poster: {
    width: 80,
    height: 120,
    borderRadius: 10,
  },
  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },
  metaText: {
    color: "#aaa",
    fontSize: 12,
    marginLeft: 4,
  },
  ratingBadge: {
    backgroundColor: "#1F1F1F",
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 8,
    alignSelf: "flex-start",
  },
  ratingText: {
    color: "#FFA500",
    fontWeight: "bold",
    fontSize: 14,
  },
  tabContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    borderBottomWidth: 1,
    borderBottomColor: "#222",
    marginHorizontal: 10,
    marginTop: 10,
  },
  tabButton: {
    paddingVertical: 10,
  },
  tabText: {
    color: "#888",
    fontSize: 14,
  },
  activeTabButton: {
    borderBottomWidth: 2,
    borderBottomColor: "#00A8FF",
  },
  activeTabText: {
    color: "#00A8FF",
    fontWeight: "600",
  },
  tabContent: {
    padding: 16,
  },
  reviewCard: {
    flexDirection: "row",
    backgroundColor: "#1A1A1A",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "flex-start",
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    marginRight: 10,
  },
  reviewerName: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
  reviewText: {
    color: "#ccc",
    fontSize: 13,
    marginTop: 4,
  },
  reviewScore: {
    color: "#00A8FF",
    fontWeight: "bold",
    marginLeft: 6,
  },
});
