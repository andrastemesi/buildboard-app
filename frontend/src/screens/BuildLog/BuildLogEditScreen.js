import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useBuildLogs } from '../../context/BuildLogContext';
import { colors, typography, spacing, borderRadius, shadows } from '../../constants/theme';
import CustomModal from '../../components/Shared/CustomModal';
import catalogApi from '../../api/catalog';

function SearchableDropdown({ label, value, setValue, fetchOptions, testID }) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState([]);

  useEffect(() => {
    if (isOpen) {
      fetchOptions(value).then(response => {
        if (response && response.status === 200) {
          const fetchedOptions = response.data.map(item => ({ name: item.name, isCustom: false }));
          
          if (value) {
            const hasExactMatch = fetchedOptions.some(opt => opt.name.toLowerCase() === value.toLowerCase());
            const customOption = { name: `Use "${value}"`, isCustom: true };
            
            if (hasExactMatch) {
              setOptions(fetchedOptions);
            } else {
              setOptions([customOption, ...fetchedOptions]);
            }
          } else {
            setOptions(fetchedOptions);
          }
        }
      });
    }
  }, [isOpen, value, fetchOptions]);

  return (
    <View style={{ marginBottom: spacing.md }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={styles.input}
        placeholder={`Search for a ${label}...`}
        placeholderTextColor={colors.textTertiary}
        value={value}
        onChangeText={setValue}
        onFocus={() => setIsOpen(true)}
        testID={`${testID}-input`}
      />
      
      {isOpen && (
        <>
          <TouchableOpacity 
            style={styles.dropdownOverlay} 
            onPress={() => setIsOpen(false)}
            activeOpacity={1}
          />
          <View style={styles.dropdownContainer}>
            <ScrollView style={styles.dropdownList} nestedScrollEnabled testID={`${testID}-list`}>
              {options.map(opt => (
                <TouchableOpacity
                  key={opt.name}
                  style={[styles.dropdownItem, value === opt.name && styles.selectedDropdownItem]}
                  onPress={() => {
                    if (opt.isCustom) {
                      // Keep the current typed value for custom option
                      // No setValue needed since value is already correct
                    } else {
                      // Set the exact name from the catalog option
                      setValue(opt.name);
                    }
                    // Close dropdown after state update
                    setTimeout(() => setIsOpen(false), 0);
                  }}
                  activeOpacity={0.7}
                >
                  <Text style={[styles.dropdownItemText, opt.isCustom && styles.customDropdownItemText]}>{opt.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </>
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
        <TouchableOpacity style={styles.addPhotoButton} onPress={addPhoto} activeOpacity={0.8} testID="add-photo-button">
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
  const { buildLogs, addBuildLog, editBuildLog, loading } = useBuildLogs();
  const buildId = route?.params?.buildId;
  const editing = !!buildId;
  const build = editing ? buildLogs.find(b => b.id === buildId) : {};

  const [name, setName] = useState(build?.name || '');
  const [description, setDescription] = useState(build?.description || '');
  const [customCase, setCustomCase] = useState(build?.customCase || build?.case?.name || '');
  const [customPcb, setCustomPcb] = useState(build?.customPcb || build?.pcb?.name || '');
  const [customPlate, setCustomPlate] = useState(build?.customPlate || build?.plate?.name || '');
  const [customSwitches, setCustomSwitches] = useState(build?.customSwitches || build?.switches?.name || '');
  const [customKeycaps, setCustomKeycaps] = useState(build?.customKeycaps || build?.keycaps?.name || '');
  const [photos, setPhotos] = useState([]);

  // Modal state
  const [showTitleRequired, setShowTitleRequired] = useState(false);

  const handleSave = async () => {
    if (!name.trim()) {
      setShowTitleRequired(true);
      return;
    }

    const buildData = {
      name: name.trim(),
      description: description.trim(),
      customCase: customCase.trim(),
      customPcb: customPcb.trim(),
      customPlate: customPlate.trim(),
      customSwitches: customSwitches.trim(),
      customKeycaps: customKeycaps.trim(),
    };

    if (editing) {
      await editBuildLog(buildId, buildData);
      navigation.navigate('BuildLogDetail', { buildId, success: 'updated' });
    } else {
      await addBuildLog(buildData);
      navigation.navigate('BuildLogList');
    }
  };
  
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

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
            value={name}
            onChangeText={setName}
            testID="build-title-input"
          />

          <SearchableDropdown
            label="Case"
            value={customCase}
            setValue={setCustomCase}
            fetchOptions={catalogApi.getCases}
            testID="case-dropdown"
          />

          <SearchableDropdown
            label="PCB"
            value={customPcb}
            setValue={setCustomPcb}
            fetchOptions={catalogApi.getPcbs}
            testID="pcb-dropdown"
          />

          <SearchableDropdown
            label="Plate"
            value={customPlate}
            setValue={setCustomPlate}
            fetchOptions={catalogApi.getPlates}
            testID="plate-dropdown"
          />

          <SearchableDropdown
            label="Switches"
            value={customSwitches}
            setValue={setCustomSwitches}
            fetchOptions={catalogApi.getSwitches}
            testID="switches-dropdown"
          />

          <SearchableDropdown
            label="Keycaps"
            value={customKeycaps}
            setValue={setCustomKeycaps}
            fetchOptions={catalogApi.getKeycaps}
            testID="keycaps-dropdown"
          />

          <PhotoSection photos={photos} setPhotos={setPhotos} />

          <Text style={styles.label}>Notes & Modifications</Text>
          <TextInput
            style={[styles.input, styles.notesInput]}
            placeholder="Describe any modifications, lubing, filming, etc."
            placeholderTextColor={colors.textTertiary}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            testID="build-notes-input"
          />

          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={styles.saveButton}
              onPress={handleSave}
              activeOpacity={0.8}
              testID="save-build-button"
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
          </View>
        </LinearGradient>
      </ScrollView>
      {/* Custom Modals */}
      <CustomModal
        visible={showTitleRequired}
        title="Title Required"
        message="Please enter a title for your build."
        confirmText="OK"
        onlyConfirm
        onConfirm={() => setShowTitleRequired(false)}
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
  customDropdownItemText: {
    fontStyle: 'italic',
    color: colors.primary,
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
});
