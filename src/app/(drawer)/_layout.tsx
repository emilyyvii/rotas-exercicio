import { Drawer } from 'expo-router/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { MaterialIcons } from '@expo/vector-icons'

export default function DrawerLayout(){
    return(
        <GestureHandlerRootView>
            <Drawer screenOptions={{title: '', 
            headerStyle:{
              backgroundColor:"black"
            },
            headerTintColor:"white",
            drawerActiveTintColor:"#fed5f0",
            drawerInactiveTintColor:"black",
            drawerActiveBackgroundColor:"black",

            
              
            }}>
                <Drawer.Screen 
                  name='(tabs)' 
                  options={{
                    drawerLabel: 'Sobre', 
                    drawerIcon: ({color, size}) => <MaterialIcons 
                    name='home' color={color} size={size}/>
                  }}
                />
                <Drawer.Screen 
                  name='loja'
                  options={{
                    drawerLabel: 'Loja',
                    drawerIcon: ({color, size}) => <MaterialIcons
                    name='shopping-bag'  color={color} size={size}/>
                  }}
                />
            </Drawer>
        </GestureHandlerRootView>
    )
}