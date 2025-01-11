import React, { useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import StickerBoard from '@/components/board';

const StickerKeyboard = ({ visible = true, onClose, onStickerSelect }) => {
  const [stickerKeyboardVisible, setStickerKeyboardVisible] = useState(false);

  const handleStickerSelect = (sticker) => {
    console.log('Selected sticker:', sticker);
    setStickerKeyboardVisible(false);
  }
  return (
    <View style={{ flex: 1 }}>
      {/* Your existing app content including bottom tab navigator */}
      
      {/* Sticker button (typically in your chat input) */}
      <TouchableOpacity 
        onPress={() => setStickerKeyboardVisible(true)}
        style={{ padding: 10 }}
      >
        <Ionicons name="happy-outline" size={24} color="#007AFF" />
      </TouchableOpacity>

      <StickerBoard
        visible={stickerKeyboardVisible}
        onClose={() => setStickerKeyboardVisible(false)}
        onStickerSelect={handleStickerSelect}
      />
    </View>
  )
};



export default StickerKeyboard;