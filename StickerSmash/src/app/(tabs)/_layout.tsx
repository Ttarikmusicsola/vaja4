import { Tabs } from 'expo-router';

import Ionicons from '@expo/vector-icons/Ionicons';


export default function TabLayout() {
    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: '#ffd33d',
                headerStyle: { backgroundColor: '#25292e' },
                headerTintColor: '#fff',
                tabBarStyle: {
                    display: 'none',
                },
                tabBarInactiveTintColor: '#a0a0a0',
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Recepti',
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? 'home-sharp' : 'home-outline'} color={color as string} size={24} />
                    ),
                }}
            />
            <Tabs.Screen
                name="podrobnosti"
                options={{
                    title: 'Podrobnosti recepta',
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons name={focused ? 'search' : 'search-outline'} color={color as string} size={24}/>
                    ),
                }}
            />
        </Tabs>
    );
}
