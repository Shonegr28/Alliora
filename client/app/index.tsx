import { View, Text } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 bg-alliora-bg items-center justify-center px-6">
      <Text className="text-alliora-orange text-4xl font-black">
        Alliora
      </Text>

      <Text className="text-white text-xl font-bold mt-4">
        Tailwind is working
      </Text>

      <Text className="text-alliora-muted text-center mt-2">
        This is the frontend starter screen.
      </Text>
    </View>
  );
}