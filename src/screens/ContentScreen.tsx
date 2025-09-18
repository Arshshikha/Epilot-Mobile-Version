import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
} from "react-native";

type ContentItem = {
  id: string;
  type: "Announcement" | "Notification" | "Article";
  title: string;
  description: string;
  date: string;
  source: string;
  tag?: string;
};

const mockData: ContentItem[] = [
  {
    id: "1",
    type: "Announcement",
    title: "New Features Released",
    description: "We have launched new features for students.",
    date: "09/05/2025",
    source: "epilot team",
    tag: "Updates",
  },
  {
    id: "2",
    type: "Notification",
    title: "Maintenance Alert",
    description: "Scheduled maintenance on 10/05/2025.",
    date: "09/05/2025",
    source: "epilot team",
  },
  {
    id: "3",
    type: "Article",
    title: "How to Prepare for Exams",
    description: "Tips and tricks for efficient preparation.",
    date: "08/05/2025",
    source: "epilot team",
    tag: "Guides",
  },
];

const tabs = ["All", "Announcements", "Notifications", "Articles"];

const ContentScreen: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [selectedTag, setSelectedTag] = useState("All tags");

  
  const filteredData = mockData.filter((item) => {
    const tabMatch =
      selectedTab === "All" || item.type === selectedTab.slice(0, -1);
    const tagMatch = selectedTag === "All tags" || item.tag === selectedTag;
    const searchMatch =
      item.title.toLowerCase().includes(searchText.toLowerCase()) ||
      item.description.toLowerCase().includes(searchText.toLowerCase());
    return tabMatch && tagMatch && searchMatch;
  });

  const renderCard = ({ item }: { item: ContentItem }) => (
    <View style={styles.card}>
      <View style={[styles.typeTag, item.type === "Announcement" && { backgroundColor: "#4CAF50" },
      item.type === "Notification" && { backgroundColor: "#FF9800" },
      item.type === "Article" && { backgroundColor: "#2196F3" }]}>
        <Text style={styles.typeTagText}>{item.type}</Text>
      </View>
      <Text style={styles.cardTitle}>{item.title}</Text>
      <Text style={styles.cardDescription}>{item.description}</Text>
      <View style={styles.cardFooter}>
        <Text style={styles.footerText}>{item.date}</Text>
        <Text style={styles.footerText}>{item.source}</Text>
        {item.tag && <Text style={styles.footerTag}>{item.tag}</Text>}
      </View>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
     
      <View style={styles.header}>
        <Text style={styles.title}>Content Hub</Text>
        <Text style={styles.subtitle}>Announcements, notifications, and articles.</Text>
      </View>

      
      <View style={styles.tabContainer}>
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              selectedTab === tab && { borderBottomColor: "#1e90ff", borderBottomWidth: 2 },
            ]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text style={styles.tabText}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      
      <View style={styles.filterContainer}>
        <TouchableOpacity style={styles.tagFilter}>
          <Text>{selectedTag}</Text>
        </TouchableOpacity>
        <TextInput
          style={styles.searchBox}
          placeholder="Search..."
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

     
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={renderCard}
        scrollEnabled={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: "#f8f9fa" },
  header: { marginBottom: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "#1e90ff" },
  subtitle: { fontSize: 14, color: "#555", marginTop: 4 },

  tabContainer: { flexDirection: "row", marginBottom: 12 },
  tab: { marginRight: 15, paddingBottom: 6 },
  tabText: { fontSize: 14, color: "#333" },

  filterContainer: { flexDirection: "row", marginBottom: 20, alignItems: "center" },
  tagFilter: {
    borderWidth: 1,
    borderColor: "#ddd",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 10,
  },
  searchBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  typeTag: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    marginBottom: 8,
  },
  typeTagText: { color: "#fff", fontWeight: "bold", fontSize: 12 },
  cardTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 6 },
  cardDescription: { fontSize: 14, color: "#555", marginBottom: 10 },
  cardFooter: { flexDirection: "row", justifyContent: "space-between", flexWrap: "wrap" },
  footerText: { fontSize: 12, color: "#888" },
  footerTag: {
    fontSize: 12,
    color: "#1e90ff",
    backgroundColor: "#e6f0ff",
    paddingHorizontal: 6,
    borderRadius: 4,
    marginTop: 4,
  },
});

export default ContentScreen;
