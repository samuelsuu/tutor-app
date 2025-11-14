import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'

interface MyButtonProps {
    title: string;
    onPress: () => void;
}

const MyButton: React.FC<MyButtonProps> = ({title, onPress}) => {
  return (
    <View>
        <TouchableOpacity onPress={onPress}>
            <Text>{title}</Text>
        </TouchableOpacity>
    </View>
  )
}

export default MyButton

const styles = StyleSheet.create({})