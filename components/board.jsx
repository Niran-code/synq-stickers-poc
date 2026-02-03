const stickers = [
  require('../assets/stickers/1001.webp'),
  require('../assets/stickers/1002.webp'),
  require('../assets/stickers/1003.webp'),
  require('../assets/stickers/1004.webp'),
  require('../assets/stickers/1005.webp'),
  require('../assets/stickers/1006.webp'),
  require('../assets/stickers/1007.webp'),
  require('../assets/stickers/1008.webp'),
  require('../assets/stickers/1009.webp'),
  require('../assets/stickers/1010.webp'),
  require('../assets/stickers/1011.webp'),
  require('../assets/stickers/1012.webp'),
  require('../assets/stickers/1013.webp'),
  require('../assets/stickers/1014.webp'),
  require('../assets/stickers/1015.webp'),
  require('../assets/stickers/1016.webp'),
  require('../assets/stickers/1017.webp'),
  require('../assets/stickers/1018.webp'),
  require('../assets/stickers/2001.webp'),
  require('../assets/stickers/2002.webp'),
  require('../assets/stickers/2003.webp'),
  require('../assets/stickers/2004.webp'),
  require('../assets/stickers/2005.webp'),
  require('../assets/stickers/2006.webp'),
  require('../assets/stickers/2007.webp'),
  require('../assets/stickers/2008.webp'),
  require('../assets/stickers/2009.webp'),
  require('../assets/stickers/2010.webp'),
  require('../assets/stickers/2011.webp'),
  require('../assets/stickers/2012.webp'),
  require('../assets/stickers/2013.webp'),
  require('../assets/stickers/2014.webp'),
  require('../assets/stickers/3001.webp'),
  require('../assets/stickers/3002.webp'),
  require('../assets/stickers/3003.webp'),
  require('../assets/stickers/3004.webp'),
  require('../assets/stickers/3005.webp'),
  require('../assets/stickers/3006.webp'),
  require('../assets/stickers/3007.webp'),
  require('../assets/stickers/3008.webp'),
  require('../assets/stickers/3009.webp'),
  require('../assets/stickers/3010.webp'),
  require('../assets/stickers/3011.webp'),
  require('../assets/stickers/3012.webp'),
  require('../assets/stickers/3013.webp'),
  require('../assets/stickers/3014.webp'),
  require('../assets/stickers/3015.webp'),
  require('../assets/stickers/3016.webp'),
  require('../assets/stickers/3017.webp'),
  require('../assets/stickers/3018.webp'),
  require('../assets/stickers/4001.webp'),
  require('../assets/stickers/4002.webp'),
  require('../assets/stickers/4003.webp'),
  require('../assets/stickers/4004.webp'),
  require('../assets/stickers/4005.webp'),
  require('../assets/stickers/4006.webp'),
  require('../assets/stickers/4007.webp'),
  require('../assets/stickers/4008.webp'),
  require('../assets/stickers/4009.webp'),
  require('../assets/stickers/4010.webp'),
  require('../assets/stickers/4011.webp'),
  require('../assets/stickers/4012.webp'),
  require('../assets/stickers/4013.webp'),
  require('../assets/stickers/4014.webp'),
  require('../assets/stickers/5001.webp'),
  require('../assets/stickers/5002.webp'),
  require('../assets/stickers/5003.webp'),
  require('../assets/stickers/5004.webp'),
  require('../assets/stickers/5005.webp'),
  require('../assets/stickers/5006.webp'),
  require('../assets/stickers/5007.webp'),
  require('../assets/stickers/5008.webp'),
  require('../assets/stickers/5009.webp'),
  require('../assets/stickers/6001.webp'),
  require('../assets/stickers/6002.webp'),
  require('../assets/stickers/6003.webp'),
  require('../assets/stickers/6004.webp'),
  require('../assets/stickers/6005.webp'),
  require('../assets/stickers/6006.webp'),
  require('../assets/stickers/6007.webp'),
  require('../assets/stickers/6008.webp'),
  require('../assets/stickers/6009.webp'),
  require('../assets/stickers/6010.webp'),
  require('../assets/stickers/6011.webp'),
  require('../assets/stickers/6012.webp'),
  require('../assets/stickers/6013.webp'),
  require('../assets/stickers/6014.webp'),
  require('../assets/stickers/6015.webp'),
  require('../assets/stickers/6016.webp'),
  require('../assets/stickers/6017.webp'),
  require('../assets/stickers/6018.webp'),
  require('../assets/stickers/6019.webp'),
  require('../assets/stickers/6020.webp'),
  require('../assets/stickers/6021.webp'),
  require('../assets/stickers/6022.webp'),
  require('../assets/stickers/6023.webp'),
  require('../assets/stickers/6024.webp'),
  require('../assets/stickers/6025.webp'),
  require('../assets/stickers/8001.webp'),
  require('../assets/stickers/8002.webp'),
  require('../assets/stickers/8003.webp'),
  require('../assets/stickers/8004.webp'),
  require('../assets/stickers/8005.webp'),
  require('../assets/stickers/8006.webp'),
  require('../assets/stickers/8007.webp'),
  require('../assets/stickers/8008.webp'),
  require('../assets/stickers/8009.webp'),
  require('../assets/stickers/8010.webp'),
  require('../assets/stickers/8011.webp'),
  require('../assets/stickers/8012.webp'),
  require('../assets/stickers/9001.webp'),
];
import React, { useState } from 'react';
import {
  View,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Modal,
  Text,
  SafeAreaView,
  Platform,
  StatusBar,
  Pressable,
  TextInput,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { EmojiKeyboard, emojisByCategory } from 'rn-emoji-keyboard';

const StickerBoard = ({ visible = true, onClose, onStickerSelect, inline = false }) => {
  const [activeTab, setActiveTab] = useState('stickers'); // 'stickers' or 'emojis'
  const [searchPhrase, setSearchPhrase] = useState('');
  const numColumns = 4;
  const screenWidth = Dimensions.get('window').width;
  const stickerSize = screenWidth / numColumns - 16;

  const renderSticker = ({ item }) => (
    <TouchableOpacity
      style={styles.stickerContainer}
      onPress={() => onStickerSelect?.({ type: 'sticker', content: item })}
      activeOpacity={0.6}
    >
      <Image
        source={item}
        style={[styles.sticker, { width: stickerSize, height: stickerSize }]}
        contentFit="contain"
        transition={1000}
      />
    </TouchableOpacity>
  );

  const handleEmojiSelect = (emojiObject) => {
    onStickerSelect?.({ type: 'emoji', content: emojiObject.emoji });
  };

  const getFilteredEmojis = () => {
    if (!searchPhrase) return emojisByCategory;

    const filtered = emojisByCategory.map(category => ({
      ...category,
      data: category.data.filter(emoji =>
        emoji.name.toLowerCase().includes(searchPhrase.toLowerCase()) ||
        emoji.emoji.includes(searchPhrase) ||
        (emoji.keywords && emoji.keywords.some(k => k.toLowerCase().includes(searchPhrase.toLowerCase())))
      )
    })).filter(category => category.data.length > 0);

    return filtered;
  }

  const renderHeader = () => (
    <View style={styles.header}>
      {!inline && (
        <View style={styles.headerTopRow}>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color="#8e8e93" />
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'stickers' && styles.activeTab]}
          onPress={() => setActiveTab('stickers')}
        >
          <Text style={[styles.tabText, activeTab === 'stickers' && styles.activeTabText]}>Stickers</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'emojis' && styles.activeTab]}
          onPress={() => setActiveTab('emojis')}
        >
          <Text style={[styles.tabText, activeTab === 'emojis' && styles.activeTabText]}>Emojis</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={20} color="#8e8e93" style={styles.searchIcon} />
        <TextInput
          style={[styles.searchPlaceholder, { flex: 1, padding: 0 }]}
          placeholder={activeTab === 'stickers' ? "Search stickers" : "Search emojis"}
          placeholderTextColor="#8e8e93"
          value={searchPhrase}
          onChangeText={setSearchPhrase}
        />
      </View>
    </View>
  );

  const content = (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      {renderHeader()}
      {activeTab === 'stickers' ? (
        <FlatList
          data={stickers}
          renderItem={renderSticker}
          keyExtractor={(_, index) => index.toString()}
          numColumns={numColumns}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.stickerList}
        />
      ) : (
        <View style={{ flex: 1 }}>
          <EmojiKeyboard
            onEmojiSelected={handleEmojiSelect}
            categoryPosition="top"
            enableRecentlyUsed
            enableSearchBar={false}
            emojisByCategory={getFilteredEmojis()}
            disabledCategories={['search']}
            disableSafeArea
          />
        </View>
      )}
    </View>
  );

  if (inline) {
    if (!visible) return null;
    return (
      <View style={{ height: 350, borderTopWidth: 1, borderTopColor: '#e5e5ea' }}>
        {content}
      </View>
    );
  }

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >
      <Pressable style={styles.modalOverlay} onPress={onClose}>
        <View style={styles.modalContent}>
          <SafeAreaView style={styles.container}>
            {content}
          </SafeAreaView>
        </View>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    height: '70%',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    overflow: 'hidden',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#f6f6f6',
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    paddingBottom: 8,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  closeButton: {
    padding: 4,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    marginRight: 8,
    borderRadius: 20,
    backgroundColor: '#e4e4e4',
  },
  activeTab: {
    backgroundColor: '#007AFF',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8e8e93',
  },
  activeTabText: {
    color: '#fff',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e4e4e4',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginHorizontal: 16,
    marginBottom: 8,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchPlaceholder: {
    color: '#8e8e93',
    fontSize: 15,
  },
  stickerList: {
    padding: 8,
    backgroundColor: '#fff',
  },
  stickerContainer: {
    margin: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
  },
  sticker: {
    borderRadius: 8,
  },
});

export default StickerBoard;