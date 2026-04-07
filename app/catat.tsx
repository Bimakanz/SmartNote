import React, { useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  Modal,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { router, useLocalSearchParams } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'
import DateTimePicker from '@react-native-community/datetimepicker'
import * as ImagePicker from 'expo-image-picker'
import { Image } from 'expo-image'

export default function CatatScreen() {
  const { editId } = useLocalSearchParams()

  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tag, setTag] = useState('')
  
  const [modalVisible, setModalVisible] = useState(false)
  const [tempTag, setTempTag] = useState('')
  const [imageUri, setImageUri] = useState<string | null>(null)

  // State untuk DatePicker
  const [rawDate, setRawDate] = useState(new Date())
  const [showDatePicker, setShowDatePicker] = useState(false)

  const getFormattedDate = (d: Date) => {
    const months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ]
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`
  }
  const [dateStr, setDateStr] = useState(getFormattedDate(rawDate))

  React.useEffect(() => {
    // If we're editing, fetch existing note data
    if (editId) {
      const loadNote = async () => {
        try {
          const storedNotes = await AsyncStorage.getItem('@my_notes');
          if (storedNotes) {
            const notes = JSON.parse(storedNotes);
            const noteToEdit = notes.find((n: any) => n.id === editId);
            if (noteToEdit) {
              setTitle(noteToEdit.title !== 'Tanpa Judul' ? noteToEdit.title : '');
              setContent(noteToEdit.body);
              setTag(noteToEdit.tag);
              setDateStr(noteToEdit.date);
              if (noteToEdit.imageUri) setImageUri(noteToEdit.imageUri);
            }
          }
        } catch (e) {
          console.error("Error loading note for editing", e);
        }
      }
      loadNote();
    }
  }, [editId]);

  const onChangeDate = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false)
    if (selectedDate) {
      setRawDate(selectedDate)
      setDateStr(getFormattedDate(selectedDate))
    }
  }

  const handleSave = async () => {
    if (!title.trim() && !content.trim()) {
      alert('Judul atau isi catatan tidak boleh kosong!')
      return
    }

    try {
      const existingNotesStr = await AsyncStorage.getItem('@my_notes')
      const existingNotes: any[] = existingNotesStr ? JSON.parse(existingNotesStr) : []

      const notePayload = {
        id: editId ? editId : Date.now().toString(),
        title: title.trim() || 'Tanpa Judul',
        body: content.trim(),
        tag: tag || 'General',
        date: dateStr,
        imageUri: imageUri,
      }

      let updatedNotes
      if (editId) {
        updatedNotes = existingNotes.map(n => n.id === editId ? notePayload : n)
      } else {
        updatedNotes = [notePayload, ...existingNotes]
      }

      await AsyncStorage.setItem('@my_notes', JSON.stringify(updatedNotes))
      
      if (editId) {
        // Setelah edit selesai, langsung tendang ke Home (index.tsx)
        router.replace('/(tabs)')
      } else {
        // Jika buat baru dari awal
        router.back()
      }
    } catch (e) {
      console.error('Failed to save note', e)
      alert('Gagal menyimpan catatan.')
    }
  }

  const handleAddTag = () => {
    setTag(tempTag)
    setModalVisible(false)
  }

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    })

    if (!result.canceled) {
      setImageUri(result.assets[0].uri)
    }
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
            <Ionicons name="arrow-back" size={24} color="#1C1C2E" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Tulis Catatan</Text>
          <TouchableOpacity onPress={handleSave} style={styles.headerBtnRight}>
            <Text style={styles.saveBtnText}>Simpan</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          {/* PILLS ROW */}
          <View style={styles.pillsRow}>
            <TouchableOpacity style={styles.pill} onPress={() => setShowDatePicker(true)}>
              <Ionicons name="calendar-outline" size={16} color="#1968CB" />
              <Text style={styles.pillText}>{dateStr}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.pill} onPress={() => { setTempTag(tag); setModalVisible(true); }}>
              <Ionicons name="add-circle-outline" size={16} color="#1968CB" />
              <Text style={styles.pillText}>{tag ? tag : 'Tambah Tag'}</Text>
            </TouchableOpacity>
          </View>

          {/* DATE PICKER Component */}
          {showDatePicker && (
            <DateTimePicker
              value={rawDate}
              mode="date"
              display="default"
              onChange={onChangeDate}
            />
          )}

          {/* INPUT JUDUL */}
          <TextInput
            style={styles.titleInput}
            placeholder="Judul Catatan"
            placeholderTextColor="#D1D5DB"
            value={title}
            onChangeText={setTitle}
          />
          <View style={styles.titleBorderBottom} />

          {/* PREVIEW GAMBAR */}
          {imageUri && (
            <View style={styles.imagePreviewContainer}>
              <Image source={{ uri: imageUri }} style={styles.imagePreview} contentFit="cover" />
              <TouchableOpacity style={styles.removeImageBtn} onPress={() => setImageUri(null)}>
                <Ionicons name="close-circle" size={24} color="#FFF" />
              </TouchableOpacity>
            </View>
          )}

          {/* INPUT BODY */}
          <TextInput
            style={styles.bodyInput}
            placeholder="Mulai mengetik ide kamu di sini..."
            placeholderTextColor="#D1D5DB"
            multiline
            textAlignVertical="top"
            value={content}
            onChangeText={setContent}
          />
        </ScrollView>

        {/* BOTTOM TOOLBAR */}
        <View style={styles.toolbarWrapper}>
          <View style={styles.toolbar}>
            <TouchableOpacity style={styles.toolBtn}>
              <Text style={{ fontWeight: 'bold', fontSize: 18, color: '#fff' }}>B</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolBtn}>
              <Text style={{ fontStyle: 'italic', fontSize: 18, color: '#fff' }}>I</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolBtn}>
              <Ionicons name="list" size={20} color="#fff" />
            </TouchableOpacity>
            
            <View style={styles.toolbarDivider} />

            <TouchableOpacity style={styles.toolBtn} onPress={pickImage}>
              <Ionicons name="image-outline" size={20} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.toolBtn}>
              <Ionicons name="mic-outline" size={20} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.smartAiBtn}>
              <Ionicons name="color-wand" size={18} color="#fff" />
              <Text style={styles.smartAiText}>SMART AI</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* MODAL TAMBAH TAG */}
        <Modal
          visible={modalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Tambah Tag Kategori</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="Contoh: Pekerjaan, Ide, dll"
                value={tempTag}
                onChangeText={setTempTag}
                autoFocus
                maxLength={20}
              />
              <View style={styles.modalActions}>
                <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.modalCancelBtn}>
                  <Text style={styles.modalCancelText}>Batal</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={handleAddTag} style={styles.modalSaveBtn}>
                  <Text style={styles.modalSaveText}>Tambah</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#F7F8FA',
  },
  headerBtn: {
    padding: 8,
    marginLeft: -8,
  },
  headerBtnRight: {
    padding: 8,
    marginRight: -8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1C2E',
  },
  saveBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1968CB',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 140, // Space for the toolbar
  },
  pillsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
    gap: 12,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  pillText: {
    fontSize: 13,
    color: '#4B5563',
    fontWeight: '500',
  },
  titleInput: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1C1C2E',
    paddingVertical: 8,
  },
  titleBorderBottom: {
    height: 4,
    backgroundColor: '#1968CB',
    width: 60,
    marginTop: 4,
    marginBottom: 24,
    borderRadius: 2,
  },
  imagePreviewContainer: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 20,
    overflow: 'hidden',
    position: 'relative',
  },
  imagePreview: {
    width: '100%',
    height: '100%',
  },
  removeImageBtn: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 12,
  },
  bodyInput: {
    fontSize: 16,
    color: '#4B5563',
    lineHeight: 26,
    minHeight: 300,
  },
  toolbarWrapper: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 24 : 16,
    left: 20,
    right: 20,
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#374151',
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  toolBtn: {
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolbarDivider: {
    width: 1,
    height: 20,
    backgroundColor: '#4B5563',
    marginHorizontal: 4,
  },
  smartAiBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1968CB',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 6,
  },
  smartAiText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 0.5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1C1C2E',
    marginBottom: 16,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: '#1C1C2E',
    marginBottom: 24,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
  modalCancelBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  modalCancelText: {
    color: '#6B7280',
    fontSize: 15,
    fontWeight: '600',
  },
  modalSaveBtn: {
    backgroundColor: '#1968CB',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  modalSaveText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
})
