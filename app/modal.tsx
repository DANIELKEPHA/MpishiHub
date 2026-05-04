import { Link } from "expo-router";
import { View, Text } from "react-native";

export default function ModalScreen() {
  return (
      <View className="flex-1 items-center justify-center p-5 bg-white">
        <Text className="text-2xl font-bold text-gray-900">
          This is a modal
        </Text>

        <Link href="/" dismissTo asChild>
          <Text className="mt-4 text-blue-600 text-base">
            Go to home screen
          </Text>
        </Link>
      </View>
  );
}