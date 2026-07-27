import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  TextInput,
  StyleSheet,
  ScrollView,
  Pressable,
  ToastAndroid,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { Picker } from "@react-native-picker/picker";
import { Ionicons } from "@expo/vector-icons";
import Colors from "../../constants/Colors";
import * as ImagePicker from "expo-image-picker";
import { useUser } from "@clerk/clerk-expo";
import { supabase } from "../../config/supabase";

export default function AddNewPet() {
  const router = useRouter();
  const { user } = useUser();

  const [formData, setFormData] = useState({});
  const [categoryList, setCategoryList] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [image, setImage] = useState();
  const [loader, setLoader] = useState(false);

  // 🔥 Fetch Categories from Supabase
  useEffect(() => {
    const fetchCategories = async () => {
      const { data, error } = await supabase
        .from("category")
        .select("*");

      if (error) {
        console.log("Category Error:", error);
      } else {
        setCategoryList(data);
      }
    };

    fetchCategories();
  }, []);

  // 🔥 Image Picker
  const imagePicker = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      quality: 0.4, // reduce size
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleInputChange = (fieldName, fieldValue) => {
    setFormData((prev) => ({
      ...prev,
      [fieldName]: fieldValue,
    }));
  };

  const onSubmit = async () => {
    if (!image) {
      ToastAndroid.show("Please Select Image", ToastAndroid.SHORT);
      return;
    }

    if (Object.keys(formData).length !== 8) {
      ToastAndroid.show("Enter All Details", ToastAndroid.SHORT);
      return;
    }

    UploadImage();
  };

  // 🔥 Upload Image to Supabase Storage
  const UploadImage = async () => {
  try {
    setLoader(true);

    const response = await fetch(image);
    const arrayBuffer = await response.arrayBuffer();

    const fileName = `${Date.now()}.jpg`;

    const { error } = await supabase.storage
      .from("pet-images")
      .upload(fileName, arrayBuffer, {
        contentType: "image/jpeg",
      });

    if (error) throw error;

    const { data } = supabase.storage
      .from("pet-images")
      .getPublicUrl(fileName);

    await SaveFormData(data.publicUrl);

    setLoader(false);
    router.replace("/(tabs)/home");

  } catch (error) {
    console.log("Upload Failed:", error);
    setLoader(false);
  }
};

  // 🔥 Save Data to Supabase Table
  const SaveFormData = async (ImageUrl) => {
    const { error } = await supabase.from("pets").insert([
      {
        ...formData,
        image_url: ImageUrl,
        userName: user?.fullName,
        userEmail: user?.primaryEmailAddress?.emailAddress,
        userImage: user?.imageUrl,
        isAdopted: false,
      },
    ]);

    if (error) {
      console.log("Insert Error:", error);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add New Pet</Text>
      </View>

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Add New Pet For Adoption</Text>

        <Pressable onPress={imagePicker}>
          {!image ? (
            <Image
              source={require("../../assets/images/placeholder.png")}
              style={styles.image}
            />
          ) : (
            <Image source={{ uri: image }} style={styles.image} />
          )}
        </Pressable>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Category *</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={selectedCategory}
              onValueChange={(value) => {
                setSelectedCategory(value);
                handleInputChange("category", value);
              }}
            >
              <Picker.Item label="Select Category" value="" />
              {categoryList.map((item) => (
                <Picker.Item
                  key={item.id}
                  label={item.name}
                  value={item.name}
                />
              ))}
            </Picker>
          </View>
        </View>

        {["name", "breed", "age", "weight", "address"].map((field) => (
          <View key={field} style={styles.inputContainer}>
            <Text style={styles.label}>
              {field.charAt(0).toUpperCase() + field.slice(1)} *
            </Text>
            <TextInput
              style={styles.input}
              keyboardType={field === "age" || field === "weight" ? "numeric" : "default"}
              onChangeText={(value) => handleInputChange(field, value)}
            />
          </View>
        ))}

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Gender *</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={formData.gender}
              onValueChange={(value) =>
                handleInputChange("gender", value)
              }
            >
              <Picker.Item label="Select Gender" value="" />
              <Picker.Item label="Male" value="Male" />
              <Picker.Item label="Female" value="Female" />
            </Picker>
          </View>
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>About *</Text>
          <TextInput
            style={[styles.input, { height: 100 }]}
            multiline
            onChangeText={(value) => handleInputChange("about", value)}
          />
        </View>

        <TouchableOpacity
          style={styles.button}
          disabled={loader}
          onPress={onSubmit}
        >
          {loader ? (
            <ActivityIndicator size={"large"} />
          ) : (
            <Text style={styles.buttonText}>Submit</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 15,
    paddingBottom: 30,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: 50,
    paddingHorizontal: 15,
    paddingBottom: 15,
    backgroundColor: "#fff",
    elevation: 4,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 15,
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: Colors.GRAY,
    marginBottom: 20,
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    marginBottom: 5,
  },
  input: {
    padding: 15,
    backgroundColor: Colors.LIGHT_GRAY,
    borderRadius: 7,
  },
  pickerContainer: {
    backgroundColor: Colors.LIGHT_GRAY,
    borderRadius: 7,
  },
  button: {
    padding: 15,
    backgroundColor: Colors.PRIMARY,
    borderRadius: 7,
    marginTop: 10,
  },
  buttonText: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "600",
  },
});