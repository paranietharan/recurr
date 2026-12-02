import { clsx } from "clsx";
import { Tabs } from 'expo-router';
import { tabs } from '../../../contants/data';
import { Image, type ImageSourcePropType, View } from "react-native";

type TabIconProps = {
  focused: boolean;
  icon: ImageSourcePropType;
};

function TabIcon({ focused, icon }: TabIconProps) {
  return (
    <View className="tabs-icon">
      <View className={clsx('tabs-pill', focused && 'tabs-active')}>
        <Image source={icon} resizeMode="contain" className="tabs-glyph" />
      </View>
    </View>
  );
}

const TabLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#e91e63',
      }}
    >
      {
        tabs.map((tab) => (
          <Tabs.Screen
            key={tab.name}
            name={tab.name}
            options={{
              title: tab.title,
              tabBarIcon: ({ focused }) => (
                <TabIcon focused={focused} icon={tab.icon} />
              ),
            }}
          />
        ))
      }
    </Tabs>
  );
};

export default TabLayout;