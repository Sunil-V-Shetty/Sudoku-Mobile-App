import 'react-native-gesture-handler';
import React from 'react';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import DrawerMenuButton from './components/DrawerMenuButton';
import About from './pages/About';
import InputSolve from './pages/InputSolve';
import Instructions from './pages/Instructions';
import Solution from './pages/Solution';

const colors = {
  background: '#1b262c',
  surface: '#226897',
  border: '#305a75',
  text: '#ffffff',
  accent: '#bbe1fa',
};

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.background,
    card: colors.surface,
    border: colors.border,
    primary: colors.accent,
    text: colors.text,
  },
};

const Drawer = createDrawerNavigator();
const SudokuStack = createNativeStackNavigator();
const InfoStack = createNativeStackNavigator();

function getStackOptions(title) {
  return ({ navigation }) => ({
    title,
    headerStyle: { backgroundColor: colors.surface },
    headerTintColor: colors.text,
    headerTitleStyle: { fontWeight: '700' },
    headerLeft: () => (
      <DrawerMenuButton
        onPress={() => navigation.getParent('RootDrawer')?.openDrawer()}
      />
    ),
    contentStyle: { backgroundColor: colors.background },
  });
}

function SudokuNavigator() {
  return (
    <SudokuStack.Navigator>
      <SudokuStack.Screen
        name="InputSolve"
        component={InputSolve}
        options={getStackOptions('Sudoku Solver')}
      />
      <SudokuStack.Screen
        name="Solution"
        component={Solution}
        options={({ navigation }) => ({
          ...getStackOptions('Solution')({ navigation }),
          headerLeft: undefined,
        })}
      />
    </SudokuStack.Navigator>
  );
}

function InstructionsNavigator() {
  return (
    <InfoStack.Navigator>
      <InfoStack.Screen
        name="InstructionsContent"
        component={Instructions}
        options={getStackOptions('Instructions')}
      />
    </InfoStack.Navigator>
  );
}

function AboutNavigator() {
  return (
    <InfoStack.Navigator>
      <InfoStack.Screen
        name="AboutContent"
        component={About}
        options={getStackOptions('About')}
      />
    </InfoStack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer theme={theme}>
      <Drawer.Navigator
        id="RootDrawer"
        drawerContent={(props) => (
          <DrawerContentScrollView
            {...props}
            contentContainerStyle={{ flexGrow: 1, backgroundColor: colors.background }}
          >
            <DrawerItemList {...props} />
          </DrawerContentScrollView>
        )}
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: colors.background },
          drawerStyle: { width: '82%', backgroundColor: colors.background },
          drawerType: 'slide',
          drawerActiveBackgroundColor: colors.surface,
          drawerActiveTintColor: colors.accent,
          drawerInactiveTintColor: colors.text,
          drawerLabelStyle: { fontSize: 16, fontWeight: '600' },
        }}
      >
        <Drawer.Screen
          name="Sudoku"
          component={SudokuNavigator}
          options={{ title: 'Sudoku Solver' }}
        />
        <Drawer.Screen
          name="Instructions"
          component={InstructionsNavigator}
        />
        <Drawer.Screen name="About" component={AboutNavigator} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
