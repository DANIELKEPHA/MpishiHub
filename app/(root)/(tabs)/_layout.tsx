import {Tabs} from "expo-router";
import {Image, ImageSourcePropType, View} from "react-native";
import {icons} from "@/constants";

const TabIcon = ({
                     source,
                     focused,
                 }: {
    source: ImageSourcePropType;
    focused: boolean;
}) => (
    <View
        className={`items-center justify-center rounded-full ${focused ? "bg-general-300" : ""}`}
        style={{
            width: 52,
            height: 52,
            marginTop: "auto",
            marginBottom: "auto",
        }}
    >
        <View
            className={`rounded-full items-center justify-center ${focused ? "bg-general-400" : ""}`}
            style={{ width: 44, height: 44 }}
        >
            <Image
                source={source}
                tintColor="white"
                resizeMode="contain"
                style={{ width: 24, height: 24 }}
            />
        </View>
    </View>
);

const Layout = () => {

    return (
        <Tabs
            initialRouteName="home"
            screenOptions={{
                tabBarActiveTintColor: "white",
                tabBarInactiveTintColor: "white",
                tabBarShowLabel: false,
                tabBarStyle: {
                    backgroundColor: "#333333",
                    borderRadius: 30,
                    paddingBottom: 0,
                    paddingTop: 0,
                    overflow: "hidden",
                    marginHorizontal: 20,
                    marginBottom: 20,
                    height: 60,
                    position: "absolute",
                },
            }}
        >
            <Tabs.Screen
                name="home"
                options={{
                    title: "Home",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon source={icons.home} focused={focused} />
                    ),
                }}
            />
            <Tabs.Screen
                name="chefs"
                options={{
                    title: "Chefs",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon source={icons.chefs} focused={focused} />
                    ),
                }}
            />
            <Tabs.Screen
                name="chat"
                options={{
                    title: "Chat",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon source={icons.chat} focused={focused} />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <TabIcon source={icons.profile} focused={focused} />
                    ),
                }}
            />
        </Tabs>
    );
};

export default Layout;
