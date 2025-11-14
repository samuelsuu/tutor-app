import { Button, StyleSheet, Text, TouchableOpacity, View, Pressable, Image, ImageBackground } from "react-native";
import React  from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Card from "@/components/Card";
// import MyCard from "@/components/";
import MyButton from "@/components/MyButton";
import CustomButton from "@/components/CustomButton";


const index = () => {
  return (
    <SafeAreaView>
     <Card title="Name">
        <Text>Children Content</Text>
        <Button title="Click Me" onPress={() => alert("Button Pressed!")}/>
     </Card>

     <CustomButton title="but" onPress={() => alert('but')}/>

      <View style={{  backgroundColor: 'plum', padding: 20, borderRadius: 10, margin: 20 }}>
          <Card title= 'The Saint'>
            <Text style={{ color: 'orangered'}}>This is The Saints custom card component.</Text>
            <Button title="Yoo Shoot" onPress={() => alert('Pressed By The Saint!')}/>
          </Card>
      </View>
    </SafeAreaView>
  );
};

export default index;

const styles = StyleSheet.create({});
