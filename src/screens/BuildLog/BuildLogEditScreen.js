import React, { useContext, useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BuildLogContext } from '../../context/BuildLogContext';
import { CASES, PCBS, PLATES, SWITCHES, KEYCAPS } from '../../constants/componentsList';
import { colors, typography, spacing, borderRadius, shadows } from '../../constants/theme';
import CustomModal from '../../components/Shared/CustomModal';

function SearchableDropdown({ label, value, setValue, options }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchText, setSearchText] = useState('');

  const filteredOptions = options.filter(opt => 
    opt.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={{ marginBottom: spacing.md }}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity 
        style={styles.dropdownButton}
        onPress={() => setIsOpen(!isOpen)}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={[colors.surfaceTertiary, colors.surfaceSecondary]}
          style={styles.dropdownButtonGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.dropdownButtonText}>{value}</Text>
          <Text style={styles.dropdownArrow}>{isOpen ? '▲' : '▼'}</Text>
        </LinearGradient>
      </TouchableOpacity>
      
      {isOpen && (
        <View style={styles.dropdownContainer}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search..."
            placeholderTextColor={colors.textTertiary}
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
                activeOpacity={0.7}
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
    <View style={{ marginBottom: spacing.md }}>
      <Text style={styles.label}>Photos</Text>
      <ScrollView horizontal style={styles.photoContainer}>
        {photos.map((photo, index) => (
          <View key={index} style={styles.photoWrapper}>
            <Image source={photo} style={styles.photo} />
            <TouchableOpacity 
              style={styles.removePhotoButton}
              onPress={() => removePhoto(index)}
              activeOpacity={0.8}
            >
              <Text style={styles.removePhotoText}>×</Text>
            </TouchableOpacity>
          </View>
        ))}
        <TouchableOpacity style={styles.addPhotoButton} onPress={addPhoto} activeOpacity={0.8}>
          <LinearGradient
            colors={[colors.surfaceTertiary, colors.surfaceSecondary]}
            style={styles.addPhotoGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <Text style={styles.addPhotoText}>+</Text>
          </LinearGradient>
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

  // Modal state
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showDeleted, setShowDeleted] = useState(false);
  const [showTitleRequired, setShowTitleRequired] = useState(false);
  const [showSaved, setShowSaved] = useState(false);

  const handleSave = () => {
    if (!title.trim()) {
      setShowTitleRequired(true);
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
      setShowSaved(true);
    } else {
      const newBuild = {
        id: Date.now().toString(),
        ...buildData,
        createdAt: new Date().toISOString(),
      };
      setBuildLogs([...buildLogs, newBuild]);
      setShowSaved(true);
    }
  };

  const handleDelete = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    setBuildLogs(buildLogs.filter(b => b.id !== buildId));
    setShowDeleteConfirm(false);
    setShowDeleted(true);
  };

  const closeDeletedModal = () => {
    setShowDeleted(false);
    navigation.goBack();
  };

  const closeSavedModal = () => {
    setShowSaved(false);
    navigation.goBack();
  };

  return (
    <LinearGradient
      colors={colors.gradientBackground}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
    >
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={[colors.surface, colors.surfaceSecondary]}
          style={styles.formContainer}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.title}>{editing ? 'Edit Build' : 'Add New Build'}</Text>
          
          <TextInput
            style={styles.input}
            placeholder="Build Title (e.g., 'Frost65 - Winter Edition')"
            placeholderTextColor={colors.textTertiary}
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
            placeholderTextColor={colors.textTertiary}
            value={notes}
            onChangeText={setNotes}
            multiline
            numberOfLines={4}
          />

          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={styles.saveButton}
              onPress={handleSave}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={colors.gradientPrimary}
                style={styles.saveButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.saveButtonText}>
                  {editing ? 'Save Changes' : 'Add Build'}
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            {editing && (
              <TouchableOpacity 
                style={styles.deleteButton}
                onPress={handleDelete}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={[colors.error, colors.error + '80']}
                  style={styles.deleteButtonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Text style={styles.deleteButtonText}>Delete Build</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
          </View>
        </LinearGradient>
      </ScrollView>
      {/* Custom Modals */}
      <CustomModal
        visible={showDeleteConfirm}
        title="Delete Build"
        message={`Are you sure you want to delete "${build.title}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        destructive
        onConfirm={confirmDelete}
        onCancel={() => setShowDeleteConfirm(false)}
      />
      <CustomModal
        visible={showDeleted}
        title="Deleted"
        message="Build has been deleted successfully."
        confirmText="OK"
        onlyConfirm
        onConfirm={closeDeletedModal}
      />
      <CustomModal
        visible={showTitleRequired}
        title="Title Required"
        message="Please enter a title for your build."
        confirmText="OK"
        onlyConfirm
        onConfirm={() => setShowTitleRequired(false)}
      />
      <CustomModal
        visible={showSaved}
        title={editing ? 'Build Updated' : 'Build Added'}
        message={editing ? 'Build updated successfully!' : 'Build added successfully!'}
        confirmText="OK"
        onlyConfirm
        onConfirm={closeSavedModal}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
  },
  formContainer: {
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
  },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
    textAlign: 'center',
  },
  label: {
    ...typography.body,
    fontWeight: '600',
    marginBottom: spacing.sm,
    color: colors.textSecondary,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    ...typography.body,
    backgroundColor: colors.surfaceTertiary,
    color: colors.textPrimary,
  },
  notesInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  dropdownButton: {
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  dropdownButtonGradient: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
  },
  dropdownButtonText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  dropdownArrow: {
    ...typography.bodySmall,
    color: colors.textTertiary,
  },
  dropdownContainer: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surfaceTertiary,
    marginTop: spacing.xs,
    maxHeight: 200,
  },
  searchInput: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    padding: spacing.md,
    ...typography.body,
    color: colors.textPrimary,
    backgroundColor: colors.surfaceTertiary,
  },
  dropdownList: {
    maxHeight: 150,
  },
  dropdownItem: {
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  selectedDropdownItem: {
    backgroundColor: colors.primary + '20',
  },
  dropdownItemText: {
    ...typography.body,
    color: colors.textPrimary,
  },
  photoContainer: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
  },
  photoWrapper: {
    marginRight: spacing.md,
    position: 'relative',
  },
  photo: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.md,
  },
  removePhotoButton: {
    position: 'absolute',
    top: -spacing.xs,
    right: -spacing.xs,
    backgroundColor: colors.error,
    borderRadius: borderRadius.full,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removePhotoText: {
    color: colors.textPrimary,
    ...typography.bodySmall,
    fontWeight: 'bold',
  },
  addPhotoButton: {
    width: 80,
    height: 80,
    borderRadius: borderRadius.md,
    overflow: 'hidden',
  },
  addPhotoGradient: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  addPhotoText: {
    ...typography.h3,
    color: colors.textTertiary,
  },
  buttonContainer: {
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  saveButton: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  saveButtonGradient: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  saveButtonText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  deleteButton: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  deleteButtonGradient: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  deleteButtonText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
}); 