import { StatusBar } from 'expo-status-bar';
import { Text, View, TouchableOpacity, StyleSheet } from 'react-native'; // <-- add StyleSheet
import { NavigationContainer, DarkTheme} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import React, { useState, useEffect } from 'react';
import * as Haptics from 'expo-haptics';
import * as Notifications from 'expo-notifications';

function TimerScreen() {
  const [seconds, setSeconds] = useState(120);
  const [running, setRunning] = useState(false);
  const [preset, setPreset] = useState(120); // Store the last selected preset

  useEffect(() => {
    let interval: NodeJS.Timeout | undefined;
    if (running && seconds > 0) {
      interval = setInterval(() => setSeconds((s) => s - 1), 1000);
    } else if (seconds === 0 && running) {
      setRunning(false);
      Notifications.scheduleNotificationAsync({
        content: {
          title: "Timer",
          body: "Your timer has finished.",
        },
        trigger: null, // Send immediately
      });
    }
    return () => clearInterval(interval);
  }, [running, seconds]);

  // When a preset is selected, update both seconds and preset
  const handlePreset = (value: number) => {
    setPreset(value);
    setSeconds(value);
    setRunning(false);
  };

  return (
    <View style={styles.container}>
      <View style={{ flex: 1, width: '100%', alignItems: 'center', justifyContent: 'center' }}>
        <Text style={styles.timerText}>{seconds}s</Text>
        <View style={styles.iconRow}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => {
              setSeconds((s) => Math.max(s - 1, 0)); // Decrement by 1, but not below 0
              setRunning(true);
            }}
            disabled={running}
          >
            <Ionicons name="play-circle" size={80} color={running ? 'gray' : 'white'} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setRunning(false)}
            disabled={!running}
          >
            <Ionicons
              name="pause-circle"
              size={80}
              color={running ? 'white' : 'gray'}
              style={{ opacity: running ? 1 : 0.5 }}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => { setSeconds(preset); setRunning(false); }}
          >
            <Ionicons name="refresh-circle" size={80} color="white" />
          </TouchableOpacity>
        </View>
        <View style={styles.presetRow}>
          <TouchableOpacity
            style={styles.presetButton}
            onPress={() => handlePreset(30)}
            activeOpacity={0.7}
          >
            <Text style={styles.presetText}>30s</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.presetButton}
            onPress={() => handlePreset(120)}
            activeOpacity={0.7}
          >
            <Text style={styles.presetText}>2m</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.presetButton}
            onPress={() => handlePreset(300)}
            activeOpacity={0.7}
          >
            <Text style={styles.presetText}>5m</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

function CalendarScreen() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: 'black' }}>
      <Text>Calendar</Text>
    </View>
  );
}

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer theme={DarkTheme}>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarIcon: ({ color, size }) => {
            if (route.name === 'Timer') {
              return <Ionicons name="timer" size={size} color={color} />;
            } else if (route.name === 'Calendar') {
              return <Ionicons name="calendar" size={size} color={color} />;
            }
          },
          tabBarIconStyle: { justifyContent: 'center', alignItems: 'center', marginTop:5 },
          tabBarActiveTintColor: 'white',
          tabBarInactiveTintColor: 'gray',  
        })}
      >
        <Tab.Screen name="Timer" component={TimerScreen} />
        <Tab.Screen name="Calendar" component={CalendarScreen} />
      </Tab.Navigator>
      <StatusBar style="light" />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'black',
  },
  timerText: {
    fontSize: 80,
    color: 'white',
  },
  iconRow: {
    flexDirection: 'row',
    marginTop: 30, // reduce from 20
    paddingTop: 0, // reduce from 20
  },
  iconButton: {
    marginHorizontal: 20,
  },
  presetRow: {
    flexDirection: 'row',
    marginTop: 40, // reduce from 30
  },
  presetButton: {
    marginHorizontal: 10, // reduce from 15
    paddingVertical: 8,   // reduce from 12
    paddingHorizontal: 16, // reduce from 24
    backgroundColor: 'transparent',
    borderWidth: 0,
    elevation: 0,
  },
  presetText: {
    fontSize: 20,
    color: 'white',
    fontWeight: 'bold',
  },
});
