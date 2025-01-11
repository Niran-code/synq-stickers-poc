import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import EmojiPicker, { EmojiKeyboard } from 'rn-emoji-keyboard'
import { Ionicons } from '@expo/vector-icons'

export default function emoji() {
  const [isOpen, setIsOpen] = useState(true)
  const handlePick = (emoji) => {
    console.log(emoji)
    setIsOpen(false)
  }
  return (
    <View>
      <Text>emoji</Text>
      <TouchableOpacity 
        onPress={() => setIsOpen(true)}
        style={{ padding: 10 }}
      >
        <Ionicons name="happy-outline" size={24} color="#007AFF" />
      </TouchableOpacity>
      <EmojiPicker onEmojiSelected={handlePick} open={isOpen} onClose={() => setIsOpen(false)} />
    </View>
  )
}

const styles = StyleSheet.create({})