import { MaterialIcons } from '@expo/vector-icons'
import { Tabs } from 'expo-router'

export default function TabLayout(){
    return(
        <Tabs screenOptions={{
            headerShown: false,
            tabBarLabelPosition: 'beside-icon',
            tabBarStyle:{
            flexDirection: "row",
            backgroundColor: "black",
            },
            tabBarActiveTintColor:"#fed5f0",
            tabBarInactiveTintColor:"white",
        }}>
            <Tabs.Screen 
              name='index'
              options={{
                tabBarLabel: "Sobre",
                tabBarIcon: ({color, size}) => <MaterialIcons 
                name='home' color={color} size={size} />,
                tabBarItemStyle: {flex: 1}
              }}
            />
            <Tabs.Screen 
              name='integrantes'
              options={{
                tabBarLabel: "Integrantes",
                tabBarIcon: ({color, size}) => <MaterialIcons 
                name='woman' color={color} size={size} />,
              }}
            />
             <Tabs.Screen 
              name='music'
              options={{
                tabBarLabel: "Músicas",
                tabBarIcon: ({color, size}) => <MaterialIcons 
                name='music-note' color={color} size={size} />,
              }}
            />
        </Tabs>
    )
}