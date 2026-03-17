import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity, TextInput, FlatList, SafeAreaView, Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

// ==================== SCREENS ====================

// Home Screen with AI Chat
function HomeScreen({ navigation }) {
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hi! I\'m TravelMate AI 🌎\n\nHow can I help you plan your trip today?', sender: 'ai' }
  ]);
  const [inputText, setInputText] = useState('');

  const quickActions = [
    { icon: '✈️', label: 'Flights', color: '#3b82f6' },
    { icon: '🏨', label: 'Hotels', color: '#10b981' },
    { icon: '🗺️', label: 'Explore', color: '#f59e0b' },
    { icon: '🌐', label: 'Translate', color: '#8b5cf6' },
  ];

  const aiResponses = {
    'flight': 'I can help you find the best flights! Just go to the Flights tab to search. You can filter by price, duration, and airlines.',
    'hotel': 'Looking for accommodation? Go to Hotels tab to search. I recommend checking the amenities and location scores!',
    'translate': 'I can help with translation! Tap the Translate tab. I support 50+ languages with text and voice translation.',
    'explore': 'Check out the Explore tab for interactive maps. It shows nearby attractions, restaurants, and local recommendations!',
    'default': 'Great question! Let me help you with that. You can ask me about destinations, travel tips, or use the quick actions below.'
  };

  const sendMessage = () => {
    if (!inputText.trim()) return;
    
    const userMsg = { id: Date.now().toString(), text: inputText, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    
    // Generate AI response
    const lowerInput = inputText.toLowerCase();
    let response = aiResponses.default;
    
    for (const [key, value] of Object.entries(aiResponses)) {
      if (lowerInput.includes(key)) {
        response = value;
        break;
      }
    }
    
    setTimeout(() => {
      const aiMsg = { id: (Date.now() + 1).toString(), text: response, sender: 'ai' };
      setMessages(prev => [...prev, aiMsg]);
    }, 500);
    
    setInputText('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🌎 TravelMate AI</Text>
        <Text style={styles.headerSubtitle}>Your personal travel concierge</Text>
      </View>
      
      <ScrollView style={styles.chatContainer}>
        {messages.map(msg => (
          <View key={msg.id} style={[styles.message, msg.sender === 'user' ? styles.userMessage : styles.aiMessage]}>
            <Text style={styles.messageText}>{msg.text}</Text>
          </View>
        ))}
      </ScrollView>
      
      <View style={styles.quickActions}>
        {quickActions.map((action, index) => (
          <TouchableOpacity 
            key={index} 
            style={[styles.quickActionBtn, { backgroundColor: action.color }]}
            onPress={() => action.label === 'Flights' ? navigation.navigate('Flights') : 
                       action.label === 'Hotels' ? navigation.navigate('Hotels') :
                       action.label === 'Explore' ? navigation.navigate('Explore') :
                       navigation.navigate('Translate')}
          >
            <Text style={styles.quickActionIcon}>{action.icon}</Text>
            <Text style={styles.quickActionLabel}>{action.label}</Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Ask me anything about your trip..."
          placeholderTextColor="#666"
          value={inputText}
          onChangeText={setInputText}
          onSubmitEditing={sendMessage}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
          <Ionicons name="send" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

// Explore Screen with Maps
function ExploreScreen() {
  const [selectedCategory, setSelectedCategory] = useState('attractions');
  
  const categories = [
    { id: 'attractions', icon: '🎯', label: 'Attractions' },
    { id: 'restaurants', icon: '🍽️', label: 'Restaurants' },
    { id: 'hotels', icon: '🏨', label: 'Hotels' },
    { id: 'nightlife', icon: '🌙', label: 'Nightlife' },
  ];
  
  const mockPlaces = [
    { id: 1, name: 'Eiffel Tower', distance: '2.3 km', rating: 4.8, image: '🗼' },
    { id: 2, name: 'Louvre Museum', distance: '3.1 km', rating: 4.9, image: '🏛️' },
    { id: 3, name: 'Notre Dame', distance: '4.5 km', rating: 4.7, image: '⛪' },
    { id: 4, name: 'Champs-Élysées', distance: '5.2 km', rating: 4.6, image: '🛍️' },
    { id: 5, name: 'Montmartre', distance: '6.1 km', rating: 4.5, image: '🎨' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🗺️ Explore</Text>
        <Text style={styles.headerSubtitle}>Discover amazing places nearby</Text>
      </View>
      
      <View style={styles.categoryContainer}>
        {categories.map(cat => (
          <TouchableOpacity 
            key={cat.id} 
            style={[styles.categoryBtn, selectedCategory === cat.id && styles.categoryActive]}
            onPress={() => setSelectedCategory(cat.id)}
          >
            <Text style={styles.categoryIcon}>{cat.icon}</Text>
            <Text style={[styles.categoryLabel, selectedCategory === cat.id && styles.categoryLabelActive]}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      {/* Mock Map Placeholder */}
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapText}>🗺️ Interactive Map</Text>
        <Text style={styles.mapSubtext}>Google Maps integration ready</Text>
      </View>
      
      <FlatList
        data={mockPlaces}
        keyExtractor={item => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.placesList}
        renderItem={({ item }) => (
          <View style={styles.placeCard}>
            <Text style={styles.placeImage}>{item.image}</Text>
            <Text style={styles.placeName}>{item.name}</Text>
            <Text style={styles.placeDistance}>📍 {item.distance}</Text>
            <Text style={styles.placeRating}>⭐ {item.rating}</Text>
          </View>
        )}
      />
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

// Flights Search Screen
function FlightsScreen() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  
  const mockFlights = [
    { id: 1, airline: 'Air France', from: 'CDG', to: 'JFK', time: '10:30 - 13:45', price: 450, duration: '8h 15m' },
    { id: 2, airline: 'Delta', from: 'CDG', to: 'JFK', time: '14:00 - 17:20', price: 520, duration: '8h 20m' },
    { id: 3, airline: 'United', from: 'CDG', to: 'JFK', time: '18:30 - 21:50', price: 480, duration: '8h 20m' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>✈️ Flights</Text>
        <Text style={styles.headerSubtitle}>Find the best flights</Text>
      </View>
      
      <View style={styles.searchBox}>
        <TextInput style={styles.searchInput} placeholder="From (City)" placeholderTextColor="#666" value={from} onChangeText={setFrom} />
        <TextInput style={styles.searchInput} placeholder="To (City)" placeholderTextColor="#666" value={to} onChangeText={setTo} />
        <TextInput style={styles.searchInput} placeholder="Date" placeholderTextColor="#666" value={date} onChangeText={setDate} />
        <TouchableOpacity style={styles.searchBtn}>
          <Text style={styles.searchBtnText}>Search Flights</Text>
        </TouchableOpacity>
      </View>
      
      <ScrollView style={styles.resultsContainer}>
        <Text style={styles.sectionTitle}>Best Prices</Text>
        {mockFlights.map(flight => (
          <View key={flight.id} style={styles.flightCard}>
            <View style={styles.flightHeader}>
              <Text style={styles.airline}>{flight.airline}</Text>
              <Text style={styles.price}>${flight.price}</Text>
            </View>
            <View style={styles.flightRoute}>
              <Text style={styles.routeText}>{flight.from}</Text>
              <Text style={styles.duration}>⏱️ {flight.duration}</Text>
              <Text style={styles.routeText}>{flight.to}</Text>
            </View>
            <Text style={styles.flightTime}>{flight.time}</Text>
            <TouchableOpacity style={styles.bookBtn}>
              <Text style={styles.bookBtnText}>Book Now</Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

// Hotels Search Screen
function HotelsScreen() {
  const [location, setLocation] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  
  const mockHotels = [
    { id: 1, name: 'Le Marais Boutique', location: 'Paris', price: 120, rating: 4.7, image: '🏨' },
    { id: 2, name: 'Hotel Eiffel View', location: 'Paris', price: 180, rating: 4.9, image: '🏰' },
    { id: 3, name: 'Montmartre Inn', location: 'Paris', price: 95, rating: 4.5, image: '🛌' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🏨 Hotels</Text>
        <Text style={styles.headerSubtitle}>Find perfect accommodation</Text>
      </View>
      
      <View style={styles.searchBox}>
        <TextInput style={styles.searchInput} placeholder="Location" placeholderTextColor="#666" value={location} onChangeText={setLocation} />
        <TextInput style={styles.searchInput} placeholder="Check-in" placeholderTextColor="#666" value={checkIn} onChangeText={setCheckIn} />
        <TextInput style={styles.searchInput} placeholder="Check-out" placeholderTextColor="#666" value={checkOut} onChangeText={setCheckOut} />
        <TouchableOpacity style={styles.searchBtn}>
          <Text style={styles.searchBtnText}>Search Hotels</Text>
        </TouchableOpacity>
      </View>
      
      <ScrollView style={styles.resultsContainer}>
        <Text style={styles.sectionTitle}>Top Rated</Text>
        {mockHotels.map(hotel => (
          <View key={hotel.id} style={styles.hotelCard}>
            <Text style={styles.hotelImage}>{hotel.image}</Text>
            <View style={styles.hotelInfo}>
              <Text style={styles.hotelName}>{hotel.name}</Text>
              <Text style={styles.hotelLocation}>📍 {hotel.location}</Text>
              <Text style={styles.hotelRating}>⭐ {hotel.rating}</Text>
            </View>
            <View style={styles.hotelPrice}>
              <Text style={styles.price}>${hotel.price}</Text>
              <Text style={styles.perNight}>/night</Text>
            </View>
          </View>
        ))}
      </ScrollView>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

// Translation Screen
function TranslateScreen() {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  
  const languages = [
    { code: 'en', name: 'English' },
    { code: 'fr', name: 'French' },
    { code: 'es', name: 'Spanish' },
    { code: 'de', name: 'German' },
    { code: 'it', name: 'Italian' },
    { code: 'ja', name: 'Japanese' },
    { code: 'zh', name: 'Chinese' },
    { code: 'ko', name: 'Korean' },
  ];

  const quickPhrases = [
    { phrase: 'Hello', translation: 'Bonjour', lang: 'French' },
    { phrase: 'Thank you', translation: 'Merci', lang: 'French' },
    { phrase: 'How much?', translation: 'Combien?', lang: 'French' },
    { phrase: 'Where is...?', translation: 'Où est...?', lang: 'French' },
    { phrase: 'I need help', translation: 'J\'ai besoin d\'aide', lang: 'French' },
  ];

  const translate = () => {
    if (!inputText.trim()) return;
    // Mock translation - in production, use Google Translate API
    setTranslatedText(`[${inputText}] (translated to French)`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🌐 Translate</Text>
        <Text style={styles.headerSubtitle}>Break language barriers</Text>
      </View>
      
      <View style={styles.translateContainer}>
        <TextInput 
          style={styles.translateInput} 
          placeholder="Enter text to translate..." 
          placeholderTextColor="#666"
          multiline
          value={inputText}
          onChangeText={setInputText}
        />
        <TouchableOpacity style={styles.translateBtn} onPress={translate}>
          <Text style={styles.translateBtnText}>Translate</Text>
        </TouchableOpacity>
        
        {translatedText ? (
          <View style={styles.resultBox}>
            <Text style={styles.resultLabel}>Translation:</Text>
            <Text style={styles.resultText}>{translatedText}</Text>
          </View>
        ) : null}
      </View>
      
      <View style={styles.phrasesContainer}>
        <Text style={styles.sectionTitle}>Quick Phrases</Text>
        {quickPhrases.map((item, index) => (
          <View key={index} style={styles.phraseCard}>
            <Text style={styles.phraseOriginal}>{item.phrase}</Text>
            <Text style={styles.phraseTranslated}>{item.translation}</Text>
            <Text style={styles.phraseLang}>{item.lang}</Text>
          </View>
        ))}
      </View>
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

// ==================== NAVIGATION ====================

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: '#3b82f6',
          tabBarInactiveTintColor: '#666',
          tabBarIcon: ({ color, size }) => {
            let iconName;
            if (route.name === 'Home') iconName = 'home';
            else if (route.name === 'Explore') iconName = 'map';
            else if (route.name === 'Flights') iconName = 'airplane';
            else if (route.name === 'Hotels') iconName = 'bed';
            else if (route.name === 'Translate') iconName = 'language';
            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} />
        <Tab.Screen name="Explore" component={ExploreScreen} />
        <Tab.Screen name="Flights" component={FlightsScreen} />
        <Tab.Screen name="Hotels" component={HotelsScreen} />
        <Tab.Screen name="Translate" component={TranslateScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

// ==================== STYLES ====================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f14',
  },
  header: {
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#1a1a24',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  // Chat Styles
  chatContainer: {
    flex: 1,
    padding: 16,
  },
  message: {
    padding: 14,
    borderRadius: 16,
    marginBottom: 12,
    maxWidth: '80%',
  },
  aiMessage: {
    backgroundColor: '#1e1e2e',
    alignSelf: 'flex-start',
  },
  userMessage: {
    backgroundColor: '#3b82f6',
    alignSelf: 'flex-end',
  },
  messageText: {
    color: '#fff',
    fontSize: 15,
    lineHeight: 22,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 12,
    backgroundColor: '#1a1a24',
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  quickActionBtn: {
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    width: 72,
  },
  quickActionIcon: {
    fontSize: 24,
  },
  quickActionLabel: {
    fontSize: 11,
    color: '#fff',
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#1a1a24',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#2a2a3a',
    borderRadius: 24,
    padding: 12,
    paddingLeft: 16,
    color: '#fff',
    fontSize: 15,
  },
  sendBtn: {
    backgroundColor: '#3b82f6',
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  // Category Styles
  categoryContainer: {
    flexDirection: 'row',
    padding: 12,
    gap: 8,
  },
  categoryBtn: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#1a1a24',
    borderRadius: 12,
  },
  categoryActive: {
    backgroundColor: '#3b82f6',
  },
  categoryIcon: {
    fontSize: 20,
  },
  categoryLabel: {
    fontSize: 11,
    color: '#888',
    marginTop: 4,
  },
  categoryLabelActive: {
    color: '#fff',
  },
  // Map Placeholder
  mapPlaceholder: {
    height: 200,
    backgroundColor: '#1a1a24',
    margin: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#333',
    borderStyle: 'dashed',
  },
  mapText: {
    fontSize: 24,
    color: '#666',
  },
  mapSubtext: {
    fontSize: 14,
    color: '#555',
    marginTop: 8,
  },
  // Places List
  placesList: {
    paddingHorizontal: 16,
    gap: 12,
  },
  placeCard: {
    width: 140,
    backgroundColor: '#1a1a24',
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
  },
  placeImage: {
    fontSize: 40,
    textAlign: 'center',
  },
  placeName: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  placeDistance: {
    color: '#888',
    fontSize: 12,
    marginTop: 4,
  },
  placeRating: {
    color: '#fbbf24',
    fontSize: 12,
    marginTop: 4,
  },
  // Search Styles
  searchBox: {
    padding: 16,
  },
  searchInput: {
    backgroundColor: '#1a1a24',
    borderRadius: 12,
    padding: 14,
    color: '#fff',
    fontSize: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  searchBtn: {
    backgroundColor: '#3b82f6',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  searchBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // Results
  resultsContainer: {
    flex: 1,
    padding: 16,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  // Flight Card
  flightCard: {
    backgroundColor: '#1a1a24',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  flightHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  airline: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  price: {
    color: '#10b981',
    fontSize: 20,
    fontWeight: 'bold',
  },
  flightRoute: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 16,
  },
  routeText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  duration: {
    color: '#888',
    fontSize: 13,
  },
  flightTime: {
    color: '#888',
    marginTop: 8,
  },
  bookBtn: {
    backgroundColor: '#3b82f6',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginTop: 12,
  },
  bookBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  // Hotel Card
  hotelCard: {
    backgroundColor: '#1a1a24',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  hotelImage: {
    fontSize: 40,
  },
  hotelInfo: {
    flex: 1,
    marginLeft: 12,
  },
  hotelName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  hotelLocation: {
    color: '#888',
    fontSize: 13,
    marginTop: 4,
  },
  hotelRating: {
    color: '#fbbf24',
    marginTop: 4,
  },
  hotelPrice: {
    alignItems: 'flex-end',
  },
  perNight: {
    color: '#888',
    fontSize: 12,
  },
  // Translation Styles
  translateContainer: {
    padding: 16,
  },
  translateInput: {
    backgroundColor: '#1a1a24',
    borderRadius: 12,
    padding: 16,
    color: '#fff',
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  translateBtn: {
    backgroundColor: '#8b5cf6',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 12,
  },
  translateBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultBox: {
    backgroundColor: '#1e1e2e',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#8b5cf6',
  },
  resultLabel: {
    color: '#888',
    fontSize: 12,
    marginBottom: 8,
  },
  resultText: {
    color: '#fff',
    fontSize: 18,
  },
  phrasesContainer: {
    padding: 16,
    flex: 1,
  },
  phraseCard: {
    backgroundColor: '#1a1a24',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  phraseOriginal: {
    color: '#fff',
    fontSize: 15,
    flex: 1,
  },
  phraseTranslated: {
    color: '#8b5cf6',
    fontSize: 15,
    fontWeight: 'bold',
  },
  phraseLang: {
    color: '#555',
    fontSize: 11,
    marginLeft: 12,
  },
  // Tab Bar
  tabBar: {
    backgroundColor: '#1a1a24',
    borderTopColor: '#333',
    height: 60,
    paddingBottom: 8,
    paddingTop: 8,
  },
});
