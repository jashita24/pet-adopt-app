import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
  ScrollView
} from "react-native";
import React, { useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useUser } from "@clerk/clerk-expo";
import { supabase } from "../../config/supabase";
import Colors from "../../constants/Colors";
import { Ionicons } from "@expo/vector-icons";

export default function Adoption() {

  const { petId, petName, ownerEmail } = useLocalSearchParams();
  const { user } = useUser();
  const router = useRouter();

  const [date, setDate] = useState(new Date());
  const [showDate, setShowDate] = useState(false);
  const [showTime, setShowTime] = useState(false);

  const [location, setLocation] = useState("");
  const [adopterName, setAdopterName] = useState(user?.fullName || "");
  const [adopterEmail, setAdopterEmail] =
    useState(user?.primaryEmailAddress?.emailAddress || "");
  const [contactNo, setContactNo] = useState("");

  const confirmAdoption = async () => {

    if (!adopterName || !adopterEmail || !contactNo || !location) {
      Alert.alert("Missing Info", "Please fill all details properly.");
      return;
    }

    try {
      const { error: insertError } = await supabase
        .from("adoptions")
        .insert([
          {
            petId,
            petName,
            adopterName,
            adopterEmail,
            contactNo,
            ownerEmail,
            date: date.toISOString().split("T")[0],
            time: date.toTimeString().split(" ")[0],
            location,
            status: "approved"
          }
        ]);

      if (insertError) {
        Alert.alert("Error", insertError.message);
        return;
      }

      const { error: updateError } = await supabase
        .from("pets")
        .update({ isAdopted: true })
        .eq("id", petId);

      if (updateError) {
        Alert.alert("Error", updateError.message);
        return;
      }

      Alert.alert("Success 🎉", `${petName} got home 🐾`);
      router.replace("/");

    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View style={styles.container}>

      {/* 🔥 Custom Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.replace("/")}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.replace("/")}
          style={{ flex: 1 }}
        >
          <Text style={styles.headerTitle}>Adoption</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>

        <Text style={styles.subTitle}>Adopt {petName}</Text>

        <TextInput
          placeholder="Your Name"
          value={adopterName}
          onChangeText={setAdopterName}
          style={styles.input}
        />

        <TextInput
          placeholder="Your Email"
          value={adopterEmail}
          onChangeText={setAdopterEmail}
          style={styles.input}
          keyboardType="email-address"
        />

        <TextInput
          placeholder="Contact Number"
          value={contactNo}
          onChangeText={setContactNo}
          style={styles.input}
          keyboardType="phone-pad"
        />

        <TouchableOpacity
          style={styles.input}
          onPress={() => setShowDate(true)}
        >
          <Text style={styles.dateText}>
            📅 Meeting Date: {date.toDateString()}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.input}
          onPress={() => setShowTime(true)}
        >
          <Text style={styles.dateText}>
            ⏰ Meeting Time: {date.toLocaleTimeString()}
          </Text>
        </TouchableOpacity>

        {showDate && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={(event, selectedDate) => {
              setShowDate(false);
              if (selectedDate) setDate(selectedDate);
            }}
          />
        )}

        {showTime && (
          <DateTimePicker
            value={date}
            mode="time"
            display="default"
            onChange={(event, selectedTime) => {
              setShowTime(false);
              if (selectedTime) setDate(selectedTime);
            }}
          />
        )}

        <TextInput
          placeholder="Meeting Location"
          value={location}
          onChangeText={setLocation}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.btn}
          onPress={confirmAdoption}
        >
          <Text style={styles.btnText}>Confirm Adoption</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#fff"
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 15,
    backgroundColor: "#fff",
    elevation: 3
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center"
  },

  subTitle: {
    fontSize: 18,
    marginBottom: 20,
    color: "gray"
  },

  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 15,
    borderRadius: 12,
    marginTop: 15,
    backgroundColor: "#fafafa"
  },

  dateText: {
    fontSize: 15,
    color: "#333"
  },

  btn: {
    marginTop: 30,
    backgroundColor: Colors.PRIMARY,
    padding: 16,
    borderRadius: 12,
    elevation: 3
  },

  btnText: {
    textAlign: "center",
    fontWeight: "700",
    color: "#fff",
    fontSize: 16
  }
});