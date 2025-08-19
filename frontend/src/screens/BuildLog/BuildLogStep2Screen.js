import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Image, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';
import ProgressBar from '../../components/ProgressBar';
import catalogApi from '../../api/catalog';

function SearchableDropdownWithKit({ label, value, setValue, selectedId, setSelectedId, partOfKit, setPartOfKit, fetchOptions, testID, maxLength = 55, openDropdown, setOpenDropdown, dropdownId }) {
  const [options, setOptions] = useState([]);
  const [dropdownUp, setDropdownUp] = useState(false);
  const timeoutRef = useRef(null);
  
  const isOpen = openDropdown === dropdownId;

  // Clear text when marking as part of kit
  const handlePartOfKitToggle = () => {
    setPartOfKit(!partOfKit);
    if (!partOfKit) {
      setValue(''); // Clear the text when marking as included
      setSelectedId(null);
    }
  };

  // Clear value when partOfKit becomes true
  useEffect(() => {
    if (partOfKit) {
      setValue('');
      setSelectedId(null);
    }
  }, [partOfKit, setValue, setSelectedId]);

  useEffect(() => {
    // Clear previous timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    if (isOpen && value && value.length >= 1) {
      timeoutRef.current = setTimeout(() => {
        fetchOptions(value).then(response => {
          if (response && response.status === 200) {
            const fetchedOptions = response.data.slice(0, 5).map(item => ({ 
              id: item.id,
              displayName: item.name.toLowerCase().includes(item.brand.toLowerCase()) 
                ? item.name 
                : `[${item.brand}] ${item.name}`,
              name: item.name, 
              isCustom: false 
            }));
            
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
        }).catch(error => {
          setOptions([]);
        });
      }, 200); // 200ms debounce
    } else if (isOpen && (!value || value.length < 1)) {
      setOptions([]);
    }

    // Cleanup function
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isOpen, value, fetchOptions]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      setOptions([]); // Clear options array
    };
  }, []);

  return (
    <View style={{ marginBottom: spacing.sm }}>
      <View style={styles.labelRow}>
        <View style={styles.labelContainer}>
          <View style={styles.labelAccent} />
          <Text style={styles.label}>{label}</Text>
        </View>
        <TouchableOpacity 
          style={styles.checkboxContainer}
          onPress={handlePartOfKitToggle}
          activeOpacity={0.7}
          testID={`${testID}-part-of-kit-checkbox`}
        >
          <View style={[styles.checkbox, partOfKit && styles.checkboxChecked]}>
            {partOfKit && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.checkboxLabel}>Part of the kit</Text>
        </TouchableOpacity>
      </View>
      
      <TextInput
        style={[styles.input, partOfKit && styles.inputDisabled]}
        placeholder={partOfKit ? `${label} included in kit` : `Search for a ${label}...`}
        placeholderTextColor={colors.textTertiary}
        value={value}
        onChangeText={(text) => {
          setValue(text.slice(0, maxLength));
          setSelectedId(null);
        }}
        onFocus={(event) => {
          if (!partOfKit) {
            setOpenDropdown(dropdownId);
            // Check if we're in the bottom half of the screen (for test compatibility)
            if (event?.target?.measure) {
              event.target.measure((x, y, width, height, pageX, pageY) => {
                const windowHeight = 800; // Approximate screen height
                setDropdownUp && setDropdownUp(pageY > windowHeight * 0.6);
              });
            }
          }
        }}
        editable={!partOfKit}
        testID={`${testID}-input`}
        maxLength={maxLength}
      />
      
      {isOpen && !partOfKit && options.length > 0 && (
        <View style={styles.dropdownContainer}>
          <ScrollView style={styles.dropdownList} nestedScrollEnabled testID={`${testID}-list`}>
            {options.map(opt => (
              <TouchableOpacity
                key={opt.displayName || opt.name}
                style={[styles.dropdownItem, value === opt.name && styles.selectedDropdownItem]}
                onPress={() => {
                  if (opt.isCustom) {
                    // Keep the current typed value for custom option
                    setSelectedId(null);
                  } else {
                    setValue(opt.name);
                    setSelectedId(opt.id);
                  }
                  setOpenDropdown(null);
                }}
                activeOpacity={0.7}
              >
                <Text style={[styles.dropdownItemText, opt.isCustom && styles.customDropdownItemText]}>{opt.displayName || opt.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}

function PhotoSection({ photos, setPhotos }) {
  const addPhoto = async () => {
    try {
      // Request permissions
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (permissionResult.granted === false) {
        Alert.alert('Permission Required', 'Please allow access to your photo library to add photos.');
        return;
      }

      // Launch image picker (images is default mediaType)
      const result = await ImagePicker.launchImageLibraryAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        const newPhoto = { uri: result.assets[0].uri };
        setPhotos([...photos, newPhoto]);
        
        // Show info about photo handling for local development
        Alert.alert(
          'Photo Added', 
          'Photo added successfully. Note: For now, photos are only stored locally and won\'t be saved to your build permanently. In the full version, photos will be uploaded to cloud storage.',
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Photo picker error:', error);
      console.error('Error details:', JSON.stringify(error, null, 2));
      Alert.alert('Error', `Unable to select photo: ${error.message}`);
    }
  };

  const removePhoto = (index) => {
    const newPhotos = photos.filter((_, i) => i !== index);
    setPhotos(newPhotos);
  };

  return (
    <View style={{ marginBottom: spacing.sm }}>
      <View style={styles.labelContainer}>
        <View style={styles.labelAccent} />
        <Text style={styles.label}>Photos</Text>
      </View>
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

export default function BuildLogStep2Screen({ navigation, route }) {
  const buildData = route?.params?.buildData || {};
  const editMode = route?.params?.editMode || false;
  
  // For edit mode, need to handle case where component might be from catalog (show name only)
  const getInitialComponentValue = (customValue, catalogItem) => {
    if (customValue) return customValue;
    if (catalogItem?.name) return catalogItem.name;
    return '';
  };
  
  const [photos, setPhotos] = useState(buildData.photos || []);
  const [description, setDescription] = useState(buildData.description || '');
  
  // Moved from Step 1
  const [customSwitches, setCustomSwitches] = useState(getInitialComponentValue(buildData.customSwitches, buildData.switches));
  const [selectedSwitchesId, setSelectedSwitchesId] = useState(buildData.switchesId || null);
  const [switchesPartOfKit, setSwitchesPartOfKit] = useState(buildData.switchesPartOfKit || false);
  const [customKeycaps, setCustomKeycaps] = useState(getInitialComponentValue(buildData.customKeycaps, buildData.keycaps));
  const [selectedKeycapsId, setSelectedKeycapsId] = useState(buildData.keycapsId || null);
  const [keycapsPartOfKit, setKeycapsPartOfKit] = useState(buildData.keycapsPartOfKit || false);
  const [customStabilizers, setCustomStabilizers] = useState(getInitialComponentValue(buildData.customStabilizers, buildData.stabilizers));
  const [selectedStabilizersId, setSelectedStabilizersId] = useState(buildData.stabilizersId || null);
  const [stabilizersPartOfKit, setStabilizersPartOfKit] = useState(buildData.stabilizersPartOfKit || false);

  const [openDropdown, setOpenDropdown] = useState(null);

  // Set header title based on edit mode
  useEffect(() => {
    navigation.setOptions({
      title: editMode ? 'Edit Build - Details' : 'New Build - Details'
    });
  }, [navigation, editMode]);

  // Cleanup selected photos on unmount
  useEffect(() => {
    return () => {
      setPhotos([]);
    };
  }, []);

  const handleNext = () => {
    const step2Data = {
      ...buildData,
      photos,
      description: description.trim(),
      customSwitches: customSwitches.trim(),
      switchesId: selectedSwitchesId,
      switchesPartOfKit,
      customKeycaps: customKeycaps.trim(),
      keycapsId: selectedKeycapsId,
      keycapsPartOfKit,
      customStabilizers: customStabilizers.trim(),
      stabilizersId: selectedStabilizersId,
      stabilizersPartOfKit,
    };

    navigation.navigate('BuildLogStep3', { buildData: step2Data, editMode });
  };

  const handleBack = () => {
    const currentData = {
      ...buildData,
      photos,
      description: description.trim(),
      customSwitches: customSwitches.trim(),
      switchesId: selectedSwitchesId,
      switchesPartOfKit,
      customKeycaps: customKeycaps.trim(),
      keycapsId: selectedKeycapsId,
      keycapsPartOfKit,
      customStabilizers: customStabilizers.trim(),
      stabilizersId: selectedStabilizersId,
      stabilizersPartOfKit,
    };
    navigation.navigate('BuildLogStep1', { buildData: currentData, editMode });
  };

  return (
    <View style={styles.container}>
      <ProgressBar 
        currentStep={2} 
        totalSteps={4} 
      />
      <LinearGradient
        colors={colors.gradientBackground}
        style={styles.gradientContainer}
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
          

          <SearchableDropdownWithKit
            label="Switches"
            value={customSwitches}
            setValue={setCustomSwitches}
            selectedId={selectedSwitchesId}
            setSelectedId={setSelectedSwitchesId}
            partOfKit={switchesPartOfKit}
            setPartOfKit={setSwitchesPartOfKit}
            fetchOptions={catalogApi.getSwitches}
            testID="switches-dropdown"
            openDropdown={openDropdown}
            setOpenDropdown={setOpenDropdown}
            dropdownId="switches-dropdown"
          />

          <SearchableDropdownWithKit
            label="Keycaps"
            value={customKeycaps}
            setValue={setCustomKeycaps}
            selectedId={selectedKeycapsId}
            setSelectedId={setSelectedKeycapsId}
            partOfKit={keycapsPartOfKit}
            setPartOfKit={setKeycapsPartOfKit}
            fetchOptions={catalogApi.getKeycaps}
            testID="keycaps-dropdown"
            openDropdown={openDropdown}
            setOpenDropdown={setOpenDropdown}
            dropdownId="keycaps-dropdown"
          />

          <SearchableDropdownWithKit
            label="Stabilizers"
            value={customStabilizers}
            setValue={setCustomStabilizers}
            selectedId={selectedStabilizersId}
            setSelectedId={setSelectedStabilizersId}
            partOfKit={stabilizersPartOfKit}
            setPartOfKit={setStabilizersPartOfKit}
            fetchOptions={catalogApi.getStabilizers}
            testID="stabilizers-dropdown"
            openDropdown={openDropdown}
            setOpenDropdown={setOpenDropdown}
            dropdownId="stabilizers-dropdown"
          />

          <View style={{ marginBottom: spacing.sm }}>
            <View style={styles.labelContainer}>
              <View style={styles.labelAccent} />
              <Text style={styles.label}>Notes & Modifications</Text>
            </View>
            <TextInput
              style={[styles.input, styles.notesInput]}
              placeholder="Describe any modifications, lubing, filming, etc."
              placeholderTextColor={colors.textTertiary}
              value={description}
              onChangeText={(text) => setDescription(text.slice(0, 150))}
              onFocus={() => setOpenDropdown(null)}
              multiline
              numberOfLines={4}
              testID="build-notes-input"
              maxLength={150}
            />
          </View>

          <PhotoSection photos={photos} setPhotos={setPhotos} />

          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={handleBack}
              activeOpacity={0.8}
              testID="back-step-button"
            >
              <Text style={styles.backButtonText}>Back</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.nextButton}
              onPress={handleNext}
              activeOpacity={0.8}
              testID="next-step-button"
            >
              <LinearGradient
                colors={colors.gradientPrimary}
                style={styles.nextButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <Text style={styles.nextButtonText}>Add [Tags]▶</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </ScrollView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  gradientContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.sm,
  },
  formContainer: {
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 2,
    borderColor: colors.border,
  },
  title: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  labelAccent: {
    width: 16,
    height: 16,
    backgroundColor: colors.primary,
    borderRadius: 2,
    marginRight: spacing.sm,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 2,
  },
  label: {
    ...typography.body,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: spacing.sm,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 4,
    marginRight: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.surfaceTertiary,
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  checkmark: {
    color: colors.textPrimary,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 16,
    marginTop: -2,
  },
  checkboxLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  inputDisabled: {
    backgroundColor: colors.surfaceSecondary,
    opacity: 0.6,
  },
  dropdownOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  dropdownContainer: {
    borderWidth: 3,
    borderColor: colors.primary,
    borderRadius: borderRadius.md,
    backgroundColor: colors.surfaceTertiary,
    marginTop: spacing.xs,
    maxHeight: 200,
    zIndex: 1001,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  dropdownList: {
    maxHeight: 150,
  },
  dropdownItem: {
    padding: spacing.sm,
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
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...typography.body,
    backgroundColor: colors.surfaceTertiary,
    color: colors.textPrimary,
  },
  notesInput: {
    height: 100,
    textAlignVertical: 'top',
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
    height: 60, // 4:3 aspect ratio (80x60)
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
    height: 60, // 4:3 aspect ratio (80x60)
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
    marginTop: spacing.md,
    flexDirection: 'row',
    gap: spacing.md,
  },
  backButton: {
    flex: 1,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surfaceTertiary,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  backButtonText: {
    ...typography.body,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  nextButton: {
    flex: 2,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  nextButtonGradient: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  nextButtonText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
});