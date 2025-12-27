import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AlignJustifyIcon, HomeIcon } from 'lucide-react-native';
import TabBar from '../components/navigation/TabBar';
import DonationsScreen from '../screens/DonationsScreen';
import HomeScreen from '../screens/HomeScreen';
import type { BottomTabParamList } from '../types/navigation';

const Tab = createBottomTabNavigator<BottomTabParamList>();

/**
 * Home view
 */
function HomeView() {
  // Render
  return (
    <Tab.Navigator
      initialRouteName='Home'
      tabBar={TabBar}
      screenOptions={{
        headerShown: false,
        freezeOnBlur: true,
      }}
    >
      <Tab.Screen
        name='Home'
        component={HomeScreen}
        options={{
          tabBarLabel: 'home:title',
          tabBarIcon: HomeTabBarIcon,
        }}
      />
      <Tab.Screen
        name='Donations'
        component={DonationsScreen}
        options={{
          tabBarLabel: 'donations:title',
          tabBarIcon: DonationsTabBarIcon,
        }}
      />
    </Tab.Navigator>
  );
}

const HomeTabBarIcon = ({ color, size }: { color: string; size: number }) => (
  <HomeIcon color={color} size={size} />
);

const DonationsTabBarIcon = ({ color, size }: { color: string; size: number }) => (
  <AlignJustifyIcon color={color} size={size} />
);

export default HomeView;
