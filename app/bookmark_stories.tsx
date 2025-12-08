import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState, useRef } from "react";
import {
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Dimensions,
  Animated,
} from "react-native";

const { width } = Dimensions.get("window");

type Bookmark = {
  id: string;
  title: string;
  image: string;
};

type Story = {
  id: string;
  title: string;
  subtitle: string;
  distance: string;
  duration: string;
  views: number;
  image: string;
  bookmarkId: string;
};

const bookmarked: Bookmark[] = [
  {
    id: "b1",
    title: "Opera House",
    image:
      "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=500&q=60",
  },
  {
    id: "b2",
    title: "Haymarket",
    image:
      "https://www.cityofsydney.nsw.gov.au/-/jssmedia/corporate/images/general/haymarket-precinct/dixonstreet_gates.jpg?mw=640",
  },
  {
    id: "b3",
    title: "Circular Quay",
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=500&q=60",
  },
];

const allStories: Story[] = [
  {
    id: "s1",
    title: "Haymarket - Henry Fine Chang",
    subtitle: "Henry Fine Chang migrated to Sydney in 1877. Successful...",
    distance: "Distance from story: 50 m",
    duration: "14m",
    views: 95,
    image:
      "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=500&q=60",
    bookmarkId: "b2",
  },
  {
    id: "s2",
    title: "Circular Quay - Sydney Opera House",
    subtitle: "The Sydney Harbour Bridge is an iconic steel arch bridge...",
    distance: "Distance from story: 280 m",
    duration: "18m",
    views: 20000,
    image:
      "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=500&q=60",
    bookmarkId: "b3",
  },
  {
    id: "s3",
    title: "Haymarket - Henry Fine Chang",
    subtitle: "Henry Fine Chang opened a small grocery shop near the market...",
    distance: "Distance from story: 60 m",
    duration: "12m",
    views: 140,
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=500&q=60",
    bookmarkId: "b2",
  },
  {
    id: "s4",
    title: "Haymarket - Chinatown Gate",
    subtitle: "Walk through the iconic Chinatown gate and discover local food...",
    distance: "Distance from story: 80 m",
    duration: "10m",
    views: 320,
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=500&q=60",
    bookmarkId: "b2",
  },
  {
    id: "s5",
    title: "Opera House - Harbour View",
    subtitle: "Discover how the Opera House changed Sydney’s skyline forever...",
    distance: "Distance from story: 150 m",
    duration: "16m",
    views: 12500,
    image:
      "https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?auto=format&fit=crop&w=500&q=60",
    bookmarkId: "b1",
  },
  {
    id: "s6",
    title: "Opera House - Backstage Stories",
    subtitle: "Behind the scenes of world-class performances and concerts...",
    distance: "Distance from story: 190 m",
    duration: "20m",
    views: 8600,
    image:
      "https://images.unsplash.com/photo-1526481280695-3c687fd543c0?auto=format&fit=crop&w=500&q=60",
    bookmarkId: "b1",
  },
  {
    id: "s7",
    title: "Circular Quay - Harbour Views",
    subtitle: "Walk along the waterfront and enjoy stunning views of the city...",
    distance: "Distance from story: 120 m",
    duration: "11m",
    views: 9800,
    image:
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=500&q=60",
    bookmarkId: "b3",
  },
  {
    id: "s8",
    title: "Circular Quay - Ferry Stories",
    subtitle: "Learn how ferries connected suburbs and shaped daily life...",
    distance: "Distance from story: 210 m",
    duration: "9m",
    views: 4300,
    image:
      "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=500&q=60",
    bookmarkId: "b3",
  },
  {
    id: "s9",
    title: "Haymarket - Market Life",
    subtitle: "Stories from stall owners and families working at the market...",
    distance: "Distance from story: 40 m",
    duration: "13m",
    views: 510,
    image:
      "https://images.unsplash.com/photo-1534297635766-a262cdcb6b0b?auto=format&fit=crop&w=500&q=60",
    bookmarkId: "b2",
  },
  {
    id: "s10",
    title: "Opera House - Design & Architecture",
    subtitle: "Discover the bold ideas behind the Opera House design...",
    distance: "Distance from story: 200 m",
    duration: "17m",
    views: 15700,
    image:
      "https://images.unsplash.com/photo-1526481280693-3b113a133871?auto=format&fit=crop&w=500&q=60",
    bookmarkId: "b1",
  },
];


export default function BookmarkedStoriesScreen() {
  const router = useRouter();
  const [selectedBookmark, setSelectedBookmark] = useState("b2");
  const scrollViewRef = useRef<ScrollView>(null);

  const scaleAnims = useRef(
    bookmarked.reduce((acc, item) => {
      acc[item.id] = new Animated.Value(item.id === "b2" ? 1.2 : 0.85);
      return acc;
    }, {} as { [key: string]: Animated.Value })
  ).current;

  const filteredStories = allStories.filter(
    (story) => story.bookmarkId === selectedBookmark
  );

  const handleBookmarkPress = (bookmarkId: string, index: number) => {
    setSelectedBookmark(bookmarkId);

    const ITEM_WIDTH = 120;
    const scrollToX = index * ITEM_WIDTH - width / 2 + ITEM_WIDTH / 2;

    scrollViewRef.current?.scrollTo({
      x: Math.max(0, scrollToX),
      animated: true,
    });


    bookmarked.forEach((item) => {
      Animated.spring(scaleAnims[item.id], {
        toValue: item.id === bookmarkId ? 1.2 : 0.85,
        useNativeDriver: true,
      }).start();
    });
  };

  const formatViews = (views: number) => {
    if (views >= 1000) return `${(views / 1000).toFixed(0)}k`;
    return views.toString();
  };

  const renderStory = ({ item }: { item: Story }) => (
    <TouchableOpacity style={styles.storyCard} activeOpacity={0.8}>
      <Image source={{ uri: item.image }} style={styles.storyImage} />
      <View style={styles.storyContent}>
        <View style={styles.storyHeader}>
          <View style={{ flex: 1 }}>
            <Text style={styles.storyTitle} numberOfLines={1}>
              {item.title}
            </Text>
            <Text style={styles.storySubtitle} numberOfLines={1}>
              {item.subtitle}
            </Text>
            <View style={styles.distanceContainer}>
              <Text style={styles.storyDistance}>{item.distance}</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#999" />
        </View>

        <View style={styles.storyFooter}>
          <View style={styles.viewsContainer}>
            <Ionicons name="eye-outline" size={16} color="#666" />
            <Text style={styles.viewsText}>{formatViews(item.views)}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.headerButton}>
          <Ionicons name="chevron-back" size={28} color="#000" />
        </TouchableOpacity>
        <Image source={require("../assets/YSLogo.png")} style={styles.logo} />
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.badgeWrapper}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Bookmarked Stories</Text>
          </View>
        </View>
        <View style={styles.bookmarkRow}>

          <TouchableOpacity
            onPress={() => {
              const idx = bookmarked.findIndex((b) => b.id === selectedBookmark);
              if (idx > 0) handleBookmarkPress(bookmarked[idx - 1].id, idx - 1);
            }}
            style={styles.arrowButton}
          >
            <Ionicons name="chevron-back" size={28} color="#444" />
          </TouchableOpacity>
          <ScrollView
            ref={scrollViewRef}
            horizontal
            scrollEnabled={false}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.bookmarkCenter}
          >
            {bookmarked.map((item, index) => {
              const selected = item.id === selectedBookmark;
              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.bookmarkItem}
                  onPress={() => handleBookmarkPress(item.id, index)}
                >
                  <Animated.View
                    style={[
                      styles.circleWrapper,
                      { transform: [{ scale: scaleAnims[item.id] }] },
                    ]}
                  >
                    <Image source={{ uri: item.image }} style={styles.circleImage} />
                  </Animated.View>

                  <Text
                    style={[
                      styles.circleLabel,
                      selected && styles.circleLabelSelected,
                    ]}
                  >
                    {item.title}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <TouchableOpacity
            onPress={() => {
              const idx = bookmarked.findIndex((b) => b.id === selectedBookmark);
              if (idx < bookmarked.length - 1)
                handleBookmarkPress(bookmarked[idx + 1].id, idx + 1);
            }}
            style={styles.arrowButton}
          >
            <Ionicons name="chevron-forward" size={28} color="#444" />
          </TouchableOpacity>
        </View>
        <View style={styles.listHeader}>
          <Text style={styles.listTitle}>Stories List</Text>
        </View>

        <FlatList
          data={filteredStories}
          keyExtractor={(item) => item.id}
          renderItem={renderStory}
          scrollEnabled={false}
          contentContainerStyle={styles.storiesList}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F8F8" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFF",
  },

  headerButton: {
    padding: 6,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },

  logo: { width: 50, height: 50, resizeMode: "contain" },

  badgeWrapper: { paddingHorizontal: 10, marginTop: 10 },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#D4F4DD",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: { fontSize: 12, fontWeight: "600", color: "#2D5F3F" },

  /* -------- FIGMA BOOKMARK -------- */
  bookmarkRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 14,
  },

  arrowButton: { padding: 8 },

  bookmarkCenter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },

  bookmarkItem: {
    width: 120,
    alignItems: "center",
  },

  circleWrapper: {
    width: 85,
    height: 85,
    borderRadius: 42.5,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },

  circleImage: {
    width: "100%",
    height: "100%",
    borderRadius: 99,
  },

  circleLabel: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },

  circleLabelSelected: {
    fontSize: 13,
    fontWeight: "700",
    color: "#000",
  },

  /* -------- STORIES LIST -------- */
  listHeader: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 10,
  },

  listTitle: { fontSize: 18, fontWeight: "700" },

  storiesList: { paddingHorizontal: 16, paddingBottom: 40 },

  storyCard: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,

    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },

  storyImage: { width: 60, height: 60, borderRadius: 30 },

  storyContent: { flex: 1, marginLeft: 12 },

  storyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  storyTitle: { fontSize: 14, fontWeight: "700" },

  storySubtitle: {
    fontSize: 11,
    color: "#666",
    marginTop: 2,
    marginBottom: 4,
  },

  distanceContainer: {
    backgroundColor: "#EEE",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },

  storyDistance: { fontSize: 10, color: "#555" },

  storyFooter: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 6,
  },

  viewsContainer: {
    flexDirection: "row",
    backgroundColor: "#EEE",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignItems: "center",
  },

  viewsText: { fontSize: 11, marginLeft: 4, color: "#666" },
});
