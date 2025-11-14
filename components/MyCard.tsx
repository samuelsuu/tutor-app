import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

interface MyCardProps {
  title: string;
  children: React.ReactNode;
}

const mycard: React.FC<MyCardProps> = ({title, children}) => {
  return (
    <View>
      <Text>{title}</Text>
      {children}
    </View>
  )
}

export default mycard

const styles = StyleSheet.create({})