import React, { useContext, useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ScrollView, TouchableOpacity, Image } from 'react-native';
import { BuildLogContext } from '../../context/BuildLogContext';
import { CASES, PCBS, PLATES, SWITCHES, KEYCAPS } from '../../constants/componentsList';

function SearchableDropdown({ label, value, setValue, options }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchText, setSearchText] = useState('');

  const filteredOptions = options.filter(opt => 
    opt.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity 
        style={styles.dropdownButton}
        onPress={() => setIsOpen(!isOpen)}
      >
        <Text style={styles.dropdownButtonText}>{value}</Text>
        <Text style={styles.dropdownArrow}>{isOpen ? '▲' : '▼'}</Text>
      </TouchableOpacity>
      
      {isOpen && (
        <View style={styles.dropdownContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search..."
            value={searchText}
            onChangeText={setSearchText}
          />
          <ScrollView style={styles.dropdownList} nestedScrollEnabled>
            {filteredOptions.map(opt => (
              <TouchableOpacity
                key={opt}
                style={[styles.dropdownItem, value === opt && styles.selectedDropdownItem]}
                onPress={() => {
                  setValue(opt);
                  setIsOpen(false);
                  setSearchText('');
                }}
              >
                <Text style={styles.dropdownItemText}>{opt}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

function PhotoSection({ photos, setPhotos }) {
  const addPhoto = () => {
    // In a real app, this would open camera/gallery
    // For MVP, we'll add placeholder photos
    const newPhotos = [...photos, require('../../../assets/icon.png')];
    setPhotos(newPhotos);
  };

  const removePhoto = (index) => {
    const newPhotos = photos.filter((_, i) => i !== index);
    setPhotos(newPhotos);
  };

  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={styles.label}>Photos</Text>
      <ScrollView horizontal style={styles.photoContainer}>
        {photos.map((photo, index) => (
          <View key={index} style={styles.photoWrapper}>
            <Image source={photo} style={styles.photo} />
            <TouchableOpacity 
              style={styles.removePhotoButton}
              onPress={() => removePhoto(index)}
            >
              <Text style={styles.removePhotoText}>×</Text>
            </TouchableOpacity>
          </View>
        ))}
        <TouchableOpacity style={styles.addPhotoButton} onPress={addPhoto}>
          <Text style={styles.addPhotoText}>+</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

export default function BuildLogEditScreen({ route, navigation }) {
  const { buildLogs, setBuildLogs } = useContext(BuildLogContext);
  const buildId = route?.params?.buildId;
  const editing = !!buildId;
  const build = editing ? buildLogs.find(b => b.id === buildId) : {};

  const [title, setTitle] = useState(build?.title || '');
  const [caseName, setCaseName] = useState(build?.case || CASES[0]);
  const [pcb, setPcb] = useState(build?.pcb || PCBS[0]);
  const [plate, setPlate] = useState(build?.plate || PLATES[0]);
  const [switches, setSwitches] = useState(build?.switches || SWITCHES[0]);
  const [keycaps, setKeycaps] = useState(build?.keycaps || KEYCAPS[0]);
  const [notes, setNotes] = useState(build?.notes || '');
  const [photos, setPhotos] = useState(build?.photos || [require('../../../assets/icon.png')]);

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Title Required', 'Please enter a title for your build.');
      return;
    }

    const buildData = {
      title: title.trim(),
      case: caseName,
      pcb,
      plate,
      switches,
      keycaps,
      notes: notes.trim(),
      photos,
    };

    if (editing) {
      setBuildLogs(buildLogs.map(b => b.id === buildId ? { ...b, ...buildData } : b));
      Alert.alert('Success', 'Build updated successfully!');
    } else {
      const newBuild = {
        id: Date.now().toString(),
        ...buildData,
        createdAt: new Date().toISOString(),
      };
      setBuildLogs([...buildLogs, newBuild]);
      Alert.alert('Success', 'Build added successfully!');
    }
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{editing ? 'Edit Build' : 'Add New Build'}</Text>
      
      <TextInput
        style={styles.input}
        placeholder="Build Title (e.g., 'Frost65 - Winter Edition')"
        value={title}
        onChangeText={setTitle}
      />

      <SearchableDropdown 
        label="Case" 
        value={caseName} 
        setValue={setCaseName} 
        options={CASES} 
      />
      
      <SearchableDropdown 
        label="PCB" 
        value={pcb} 
        setValue={setPcb} 
        options={PCBS} 
      />
      
      <SearchableDropdown 
        label="Plate" 
        value={plate} 
        setValue={setPlate} 
        options={PLATES} 
      />
      
      <SearchableDropdown 
        label="Switches" 
        value={switches} 
        setValue={setSwitches} 
        options={SWITCHES} 
      />
      
      <SearchableDropdown 
        label="Keycaps" 
        value={keycaps} 
        setValue={setKeycaps} 
        options={KEYCAPS} 
      />

      <PhotoSection photos={photos} setPhotos={setPhotos} />

      <Text style={styles.label}>Notes & Modifications</Text>
      <TextInput
        style={[styles.input, styles.notesInput]}
        placeholder="Describe any modifications, lubing, filming, etc."
        value={notes}
        onChangeText={setNotes}
        multiline
        numberOfLines={4}
      />

      <Button 
        title={editing ? 'Save Changes' : 'Add Build'} 
        onPress={handleSave}
        color="#007AFF"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'stretch',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 8,
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  notesInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  dropdownButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    backgroundColor: '#fff',
  },
  dropdownButtonText: {
    fontSize: 16,
  },
  dropdownArrow: {
    fontSize: 12,
    color: '#666',
  },
  dropdownContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fff',
    marginTop: 4,
    maxHeight: 200,
  },
  searchInput: {
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    padding: 12,
    fontSize: 16,
  },
  dropdownList: {
    maxHeight: 150,
  },
  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  selectedDropdownItem: {
    backgroundColor: '#e3f2fd',
  },
  dropdownItemText: {
    fontSize: 16,
  },
  photoContainer: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  photoWrapper: {
    marginRight: 12,
    position: 'relative',
  },
  photo: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  removePhotoButton: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#ff4444',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removePhotoText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  addPhotoButton: {
    width: 80,
    height: 80,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#ddd',
    borderStyle: 'dashed',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  addPhotoText: {
    fontSize: 24,
    color: '#666',
  },
}); 