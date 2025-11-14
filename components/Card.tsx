import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

interface CardProps {
    title: string;
    children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, children }) => {
  return (
    <View>
      <Text>{title}</Text>
      {children}
    </View>
  )
}

export default Card

const styles = StyleSheet.create({})