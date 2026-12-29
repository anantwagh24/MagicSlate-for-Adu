import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, BackHandler, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import HomeScreen from './src/screens/HomeScreen';
import AlphabetListScreen from './src/screens/AlphabetListScreen';
import NumberListScreen from './src/screens/NumberListScreen';
import NumberSpellingsScreen from './src/screens/NumberSpellingsScreen';
import BarakhadiScreen from './src/screens/BarakhadiScreen';
import TablesScreen from './src/screens/TablesScreen';
import VocabularyScreen from './src/screens/VocabularyScreen';
import TracingScreen from './src/screens/TracingScreen';
import FreeDrawScreen from './src/screens/FreeDrawScreen';
import BalloonPopGameScreen from './src/screens/BalloonPopGameScreen';
import PictureMatchGameScreen from './src/screens/PictureMatchGameScreen';
import ProfileModal from './src/components/ProfileModal';
import { getUserProfile, saveUserProfile } from './src/utils/userProfile';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [screenParams, setScreenParams] = useState({});
  const [selectedItem, setSelectedItem] = useState(null);
  const [childProfile, setChildProfile] = useState({ name: 'Little Champ', avatar: 'girl1' });
  const [showProfileModal, setShowProfileModal] = useState(false);

  // Refs for access inside BackHandler callback without reattaching listener
  const currentScreenRef = useRef('home');
  const selectedItemRef = useRef(null);

  useEffect(() => {
    currentScreenRef.current = currentScreen;
  }, [currentScreen]);

  useEffect(() => {
    selectedItemRef.current = selectedItem;
  }, [selectedItem]);

  // Load profile on startup (prompt for child's nickname if first launch)
  useEffect(() => {
    getUserProfile().then((p) => {
      if (p) {
        setChildProfile(p);
        if (p.isFirstTime) {
          setShowProfileModal(true);
        }
      }
    });
  }, []);

  const navigateBackFromTracing = (item) => {
    if (item?.type === 'hindi') {
      setCurrentScreen('hindi-list');
    } else if (item?.type === 'english') {
      setCurrentScreen('english-list');
    } else if (item?.type === 'barakhadi') {
      setCurrentScreen('barakhadi');
    } else if (item?.type === 'vocab-hi' || item?.type === 'vocab-en') {
      setCurrentScreen('vocabulary');
    } else if (item?.type === 'number-spelling') {
      setCurrentScreen('number-spellings');
    } else if (item?.type === 'hindi-number') {
      setCurrentScreen('numbers-list');
      setScreenParams({ mode: 'hindi' });
    } else if (item?.type === 'english-number') {
      setCurrentScreen('numbers-list');
      setScreenParams({ mode: 'english' });
    } else {
      setCurrentScreen('home');
    }
  };

  // Hardware Back Button Handler & Exit Confirmation
  useEffect(() => {
    const onBackPress = () => {
      const screen = currentScreenRef.current;
      const item = selectedItemRef.current;

      if (screen === 'tracing') {
        navigateBackFromTracing(item);
        return true;
      }

      if (screen !== 'home') {
        setCurrentScreen('home');
        return true;
      }

      // If already on Home, show exit confirmation dialog
      Alert.alert(
        'Exit Magic Slate? 🎒',
        'Are you sure you want to close the app?',
        [
          { text: 'Stay & Learn 🌟', style: 'cancel' },
          { text: 'Exit 🚪', style: 'destructive', onPress: () => BackHandler.exitApp() },
        ],
        { cancelable: true }
      );
      return true;
    };

    const backHandlerSubscription = BackHandler.addEventListener(
      'hardwareBackPress',
      onBackPress
    );

    return () => backHandlerSubscription.remove();
  }, []);

  const navigateTo = (screenName, params = {}) => {
    setScreenParams(params);
    setCurrentScreen(screenName);
  };

  const handleSelectTracingItem = (item) => {
    setSelectedItem(item);
    setCurrentScreen('tracing');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
  };

  const handleSaveProfile = async (newProfile) => {
    setChildProfile(newProfile);
    await saveUserProfile(newProfile);
  };

  let content = null;
  const childName = childProfile.name || 'Little Champ';

  switch (currentScreen) {
    case 'home':
      content = (
        <HomeScreen
          onNavigate={navigateTo}
          profile={childProfile}
          onOpenProfile={() => setShowProfileModal(true)}
        />
      );
      break;

    case 'hindi-list':
      content = (
        <AlphabetListScreen
          type="hindi"
          onSelectLetter={handleSelectTracingItem}
          onBack={handleBackToHome}
        />
      );
      break;

    case 'english-list':
      content = (
        <AlphabetListScreen
          type="english"
          onSelectLetter={handleSelectTracingItem}
          onBack={handleBackToHome}
        />
      );
      break;

    case 'barakhadi':
      content = (
        <BarakhadiScreen
          onSelectSyllable={handleSelectTracingItem}
          onBack={handleBackToHome}
        />
      );
      break;

    case 'numbers-list':
      content = (
        <NumberListScreen
          mode={screenParams.mode || 'english'}
          onSelectNumber={handleSelectTracingItem}
          onBack={handleBackToHome}
        />
      );
      break;

    case 'number-spellings':
      content = (
        <NumberSpellingsScreen
          onSelectSpelling={handleSelectTracingItem}
          onBack={handleBackToHome}
        />
      );
      break;

    case 'tables':
      content = <TablesScreen onBack={handleBackToHome} />;
      break;

    case 'vocabulary':
      content = (
        <VocabularyScreen
          onSelectWord={handleSelectTracingItem}
          onBack={handleBackToHome}
        />
      );
      break;

    case 'tracing':
      content = (
        <TracingScreen
          item={selectedItem}
          onBack={() => navigateBackFromTracing(selectedItem)}
          childName={childName}
        />
      );
      break;

    case 'freedraw':
      content = <FreeDrawScreen onBack={handleBackToHome} />;
      break;

    case 'balloon-game':
      content = (
        <BalloonPopGameScreen
          onBack={handleBackToHome}
          childName={childName}
        />
      );
      break;

    case 'picture-match':
      content = (
        <PictureMatchGameScreen
          onBack={handleBackToHome}
          childName={childName}
        />
      );
      break;

    default:
      content = (
        <HomeScreen
          onNavigate={navigateTo}
          profile={childProfile}
          onOpenProfile={() => setShowProfileModal(true)}
        />
      );
  }

  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <StatusBar style="dark" />
        {content}
        <ProfileModal
          visible={showProfileModal}
          profile={childProfile}
          onClose={() => setShowProfileModal(false)}
          onSave={handleSaveProfile}
        />
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
});
