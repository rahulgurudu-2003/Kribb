// import {
//   FlatList,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import "../global.css";

// const properties = [
//   { id: "1", title: "Modern Villa", city: "Mumbai", price: "₹1.2Cr" },
//   { id: "2", title: "Sea View Flat", city: "Hyderabad", price: "₹1.9Cr" },
//   { id: "3", title: "Studio Loft", city: "Pune", price: "₹56L" },
//   { id: "4", title: "Goa Place", city: "Lucknow", price: "₹67L" },
//   { id: "5", title: "Muthri Complex", city: "Gurugram", price: "₹1.5Cr" },
// ];
// export default function RootLayout() {
//   return (
//     <SafeAreaView className="bg-white p-4 flex-1">
//       <View className="text-lg font-bold text-gray-900">
//         <Text style={{ marginTop: 10, marginBottom: 20 }}>Hello Rahul</Text>

//         <TextInput
//           placeholder="Search City..."
//           placeholderTextColor="#03020299"
//           style={{
//             borderWidth: 1,
//             borderRadius: 8,
//             borderColor: "#d81814",
//             padding: 10,
//           }}
//         />

//         <TouchableOpacity
//           onPress={() => alert("Coming Soon..!")}
//           style={{
//             backgroundColor: "#2563EB",
//             borderRadius: 8,
//             padding: 12,
//             marginTop: 15,
//             alignItems: "center",
//           }}
//         >
//           <Text style={{ color: "#ffff", fontSize: 14 }}>Find Me</Text>
//         </TouchableOpacity>

//         <FlatList
//           data={properties}
//           keyExtractor={(item) => item.id}
//           contentContainerStyle={{ padding: 16 }}
//           renderItem={({ item }) => (
//             <View
//               style={{
//                 backgroundColor: "#f1f0ea",
//                 padding: 12,
//                 borderRadius: 10,
//                 marginBottom: 10,
//               }}
//             >
//               <Text style={{ fontWeight: "bold" }}>{item.title}</Text>
//               <Text style={{ color: "#666" }}>{item.city}</Text>
//               <Text style={{ color: "#e64646" }}>{item.price}</Text>
//             </View>
//           )}
//         />
//       </View>
//     </SafeAreaView>
//   );
// }

import { ClerkProvider } from "@clerk/expo";
import { tokenCache } from "@clerk/expo/token-cache";
import { Slot } from "expo-router";
import "../global.css";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY!;

if (!publishableKey) {
  throw new Error("Add your Clerk Publishable Key to the .env file");
}

export default function RootLayout() {
  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <Slot />
    </ClerkProvider>
  );
}
