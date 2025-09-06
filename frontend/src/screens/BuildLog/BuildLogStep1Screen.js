import React, { useState, useEffect, useRef } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform, Image, Alert, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';
import apiClient from '../../api/client';
import { colors, typography, spacing, borderRadius } from '../../constants/theme';
import CustomModal from '../../components/Shared/CustomModal';
import ProgressBar from '../../components/ProgressBar';
import catalogApi from '../../api/catalog';
import { useToast } from '../../context/ToastContext';

function SearchableDropdown({ label, value, setValue, selectedId, setSelectedId, setSelectedItem, fetchOptions, testID, maxLength = 55, openDropdown, setOpenDropdown, dropdownId }) {
  const [options, setOptions] = useState([]);
  const [dropdownUp, setDropdownUp] = useState(false);
  const timeoutRef = useRef(null);
  
  const isOpen = openDropdown === dropdownId;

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
              brand: item.brand,
              fullItem: item,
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
      <View style={styles.labelContainer}>
        <View style={styles.labelAccent} />
        <Text style={styles.label}>{label}</Text>
      </View>
      
      <TextInput
        style={styles.input}
        placeholder={`Search for a ${label}...`}
        placeholderTextColor={colors.textTertiary}
        value={value}
        onChangeText={(text) => {
          setValue(text.slice(0, maxLength));
          setSelectedId(null);
        }}
        onFocus={(event) => {
          setOpenDropdown(dropdownId);
          // Check if we're in the bottom half of the screen
          if (event?.target?.measure) {
            event.target.measure((x, y, width, height, pageX, pageY) => {
              const windowHeight = 800; // Approximate screen height
              setDropdownUp(pageY > windowHeight * 0.6);
            });
          }
        }}
        testID={`${testID}-input`}
        maxLength={maxLength}
      />
      
      {isOpen && options.length > 0 && (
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

function SearchableDropdownWithKit({ label, value, setValue, selectedId, setSelectedId, partOfKit, setPartOfKit, fetchOptions, testID, maxLength = 55, onFocus, openDropdown, setOpenDropdown, dropdownId }) {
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
            onFocus?.();
            // Check if we're in the bottom half of the screen
            if (event?.target?.measure) {
              event.target.measure((x, y, width, height, pageX, pageY) => {
                const windowHeight = 800; // Approximate screen height
                setDropdownUp(pageY > windowHeight * 0.6);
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

function PhotoSection({ photos, setPhotos, onUploadingChange }) {
  const [uploading, setUploading] = useState(false);
  const { showToast } = useToast();

  // Notify parent component when uploading state changes
  const setUploadingState = (state) => {
    setUploading(state);
    onUploadingChange?.(state);
  };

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
        quality: 1.0, // Get highest quality from picker
      });

      if (!result.canceled && result.assets && result.assets[0]) {
        setUploadingState(true);
        
        try {
          // Validate image dimensions
          const { width, height } = result.assets[0];
          if (!width || !height || width <= 0 || height <= 0) {
            throw new Error('Could not read valid image dimensions');
          }
          
          // Ensure 4:3 aspect ratio with auto-cropping fallback
          const croppedUri = await ensureAspectRatio(result.assets[0].uri, width, height);
          
          // Compress image if needed before upload
          const processedUri = await compressImageIfNeeded(croppedUri);
          
          // Upload to cloud storage
          const cloudUrl = await uploadImageToCloud(processedUri);
          
          const newPhoto = { uri: cloudUrl };
          setPhotos([...photos, newPhoto]);
          
          setUploadingState(false); // Reset uploading state
          showToast('Photo uploaded successfully!', 'success');
        } catch (uploadError) {
          
          // Extract meaningful error message
          let errorMessage = 'Unknown error occurred';
          
          if (uploadError.message) {
            errorMessage = uploadError.message;
          } else if (uploadError.response?.data?.message) {
            errorMessage = uploadError.response.data.message;
          } else if (uploadError.response?.status) {
            errorMessage = `Server error (${uploadError.response.status})`;
          }
          
          showToast(`Upload failed: ${errorMessage}`, 'error');
          setUploadingState(false);
        }
      }
    } catch (error) {
      Alert.alert('Error', `Unable to select photo: ${error.message}`);
      setUploadingState(false);
    }
  };

  const ensureAspectRatio = async (uri, width, height) => {
    try {
      const targetAspectRatio = 4 / 3; // 4:3 aspect ratio
      const currentAspectRatio = width / height;
      
      // If already 4:3 (with tolerance matching backend), return as-is
      if (Math.abs(currentAspectRatio - targetAspectRatio) < 0.05) {
        return uri;
      }
      
      let cropWidth, cropHeight, originX, originY;
      
      if (currentAspectRatio > targetAspectRatio) {
        // Image is wider than 4:3, crop width
        cropHeight = height;
        cropWidth = height * targetAspectRatio;
        originX = (width - cropWidth) / 2; // Center horizontally
        originY = 0;
      } else {
        // Image is taller than 4:3, crop height
        cropWidth = width;
        cropHeight = width / targetAspectRatio;
        originX = 0;
        originY = (height - cropHeight) / 2; // Center vertically
      }
      
      const croppedImage = await ImageManipulator.manipulateAsync(
        uri,
        [
          {
            crop: {
              originX: Math.round(originX),
              originY: Math.round(originY),
              width: Math.round(cropWidth),
              height: Math.round(cropHeight),
            },
          },
        ],
        {
          compress: 1.0,
          format: ImageManipulator.SaveFormat.JPEG,
        }
      );
      
      return croppedImage.uri;
    } catch (error) {
      // If cropping fails, return original
      return uri;
    }
  };

  const compressImageIfNeeded = async (uri) => {
    try {
      // Get file info to check size
      const response = await fetch(uri);
      const blob = await response.blob();
      const fileSizeInMB = blob.size / (1024 * 1024);
      
      
      // If image is 5MB or smaller, use as-is
      if (fileSizeInMB <= 5) {
        return uri;
      }
      
      // Calculate compression ratio to get under 5MB
      const targetSizeRatio = 4.5 / fileSizeInMB; // Target 4.5MB to leave some margin
      const quality = Math.min(0.9, Math.max(0.3, targetSizeRatio)); // Between 30% and 90%
      
      
      // Compress the image
      const compressedImage = await ImageManipulator.manipulateAsync(
        uri,
        [], // No resize, just compress
        {
          compress: quality,
          format: ImageManipulator.SaveFormat.JPEG,
        }
      );
      
      // Check compressed size
      const compressedResponse = await fetch(compressedImage.uri);
      const compressedBlob = await compressedResponse.blob();
      const compressedSizeInMB = compressedBlob.size / (1024 * 1024);
      
      
      return compressedImage.uri;
    } catch (error) {
      // If compression fails, return original (backend will handle rejection if too large)
      return uri;
    }
  };

  const uploadImageToCloud = async (localUri) => {
    try {
      // Detect image type from URI
      const imageType = localUri.toLowerCase().includes('.png') ? 'image/png' : 
                       localUri.toLowerCase().includes('.webp') ? 'image/webp' : 'image/jpeg';
      const fileName = `image_${Date.now()}.${imageType.split('/')[1]}`;

      const formData = new FormData();
      formData.append('images', {
        uri: localUri,
        type: imageType,
        name: fileName,
      });


      const response = await apiClient.post('/images/upload-build-images', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 30000, // 30 second timeout
      });


      // Validate response structure
      if (!response.data || !response.data.urls || !Array.isArray(response.data.urls) || response.data.urls.length === 0) {
        throw new Error('Invalid response from server: missing or empty URLs array');
      }

      return response.data.urls[0]; // Return the first (and only) uploaded URL
    } catch (error) {
      
      // Enhance error details for better debugging
      if (error.response) {
        // Server responded with error status
        const errorData = error.response.data;
        const statusCode = error.response.status;
        const errorMessage = errorData?.message || `Server error (${statusCode})`;
        
        
        throw new Error(`Upload failed: ${errorMessage}`);
      } else if (error.request) {
        // Request was made but no response received
        throw new Error('Upload failed: Network error - please check your connection');
      } else {
        // Something else happened
        throw new Error(`Upload failed: ${error.message}`);
      }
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
        <TouchableOpacity 
          style={[styles.addPhotoButton, uploading && styles.addPhotoButtonDisabled]} 
          onPress={addPhoto} 
          activeOpacity={0.8} 
          disabled={uploading || photos.length >= 5}
          testID="add-photo-button"
        >
          <LinearGradient
            colors={uploading ? colors.gradientDisabled : [colors.surfaceTertiary, colors.surfaceSecondary]}
            style={styles.addPhotoGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            {uploading ? (
              <ActivityIndicator size="small" color={colors.textSecondary} />
            ) : (
              <Text style={styles.addPhotoText}>
                {photos.length >= 5 ? '5/5' : '+'}
              </Text>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

export default function BuildLogStep1Screen({ navigation, route }) {
  const buildData = route?.params?.buildData || {};
  const editMode = route?.params?.editMode || false;
  const scrollViewRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);
  
  // For edit mode, need to handle case where component might be from catalog (show name only)
  const getInitialComponentValue = (customValue, catalogItem) => {
    if (customValue) return customValue;
    if (catalogItem?.name) return catalogItem.name;
    return '';
  };
  
  const [name, setName] = useState(buildData.name || '');
  const [customCase, setCustomCase] = useState(getInitialComponentValue(buildData.customCase, buildData.case));
  const [selectedCaseId, setSelectedCaseId] = useState(buildData.caseId || null);
  const [customPcb, setCustomPcb] = useState(getInitialComponentValue(buildData.customPcb, buildData.pcb));
  const [selectedPcbId, setSelectedPcbId] = useState(buildData.pcbId || null);
  const [pcbPartOfKit, setPcbPartOfKit] = useState(buildData.pcbPartOfKit || false);
  const [customPlate, setCustomPlate] = useState(getInitialComponentValue(buildData.customPlate, buildData.plate));
  const [selectedPlateId, setSelectedPlateId] = useState(buildData.plateId || null);
  const [platePartOfKit, setPlatePartOfKit] = useState(buildData.platePartOfKit || false);
  // Initialize photos with proper type conversion for edit mode
  const [photos, setPhotos] = useState(() => {
    const initialPhotos = buildData.photos || [];
    
    if (!editMode) {
      return initialPhotos;
    }
    
    // In edit mode, convert string URLs to {uri: url} objects
    return initialPhotos.map(photo => {
      if (typeof photo === 'string') {
        return { uri: photo };
      } else if (photo && typeof photo === 'object' && photo.uri) {
        return photo;
      } else {
        return null;
      }
    }).filter(Boolean); // Remove any null entries
  });

  const [showTitleRequired, setShowTitleRequired] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  // Set header title based on edit mode
  useEffect(() => {
    navigation.setOptions({
      title: editMode ? 'Edit Build - Core' : 'New Build - Core'
    });
  }, [navigation, editMode]);

  // Close dropdown when navigating away from screen
  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', () => {
      setOpenDropdown(null);
    });

    return unsubscribe;
  }, [navigation]);

  // Cleanup selected photos on unmount
  useEffect(() => {
    return () => {
      setPhotos([]);
    };
  }, []);

  const handleNext = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    // Close any open dropdown before navigation
    setOpenDropdown(null);
    
    if (!name.trim()) {
      setShowTitleRequired(true);
      return;
    }

    const step1Data = {
      ...buildData,
      name: name.trim(),
      customCase: customCase.trim(),
      caseId: selectedCaseId,
      customPcb: customPcb.trim(),
      pcbId: selectedPcbId,
      pcbPartOfKit,
      customPlate: customPlate.trim(),
      plateId: selectedPlateId,
      platePartOfKit,
      photos,
    };

    navigation.navigate('BuildLogStep2', { buildData: step1Data, editMode });
  };

  return (
    <View style={styles.container}>
      <ProgressBar 
        currentStep={1} 
        totalSteps={4} 
      />
      <LinearGradient
        colors={colors.gradientBackground}
        style={styles.gradientContainer}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      >
      <KeyboardAvoidingView 
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={100}
      >
        <ScrollView 
          ref={scrollViewRef}
          contentContainerStyle={styles.scrollContent} 
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <LinearGradient
            colors={[colors.surface, colors.surfaceSecondary]}
            style={styles.formContainer}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
          
          <View style={{ marginBottom: spacing.sm }}>
            <View style={styles.labelContainer}>
              <View style={styles.labelAccent} />
              <Text style={styles.label}>Build Name</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="My Endgame Build"
              placeholderTextColor={colors.textTertiary}
              value={name}
              onChangeText={(text) => setName(text.slice(0, 55))}
              onFocus={() => setOpenDropdown(null)}
              testID="build-title-input"
              maxLength={55}
            />
          </View>

          <SearchableDropdown
            label="Case / Kit"
            value={customCase}
            setValue={setCustomCase}
            selectedId={selectedCaseId}
            setSelectedId={setSelectedCaseId}
            fetchOptions={catalogApi.getCases}
            testID="case-dropdown"
            openDropdown={openDropdown}
            setOpenDropdown={setOpenDropdown}
            dropdownId="case-dropdown"
          />

          <SearchableDropdownWithKit
            label="PCB"
            value={customPcb}
            setValue={setCustomPcb}
            selectedId={selectedPcbId}
            setSelectedId={setSelectedPcbId}
            partOfKit={pcbPartOfKit}
            setPartOfKit={setPcbPartOfKit}
            fetchOptions={catalogApi.getPcbs}
            testID="pcb-dropdown"
            openDropdown={openDropdown}
            setOpenDropdown={setOpenDropdown}
            dropdownId="pcb-dropdown"
          />

          <SearchableDropdownWithKit
            label="Plate"
            value={customPlate}
            setValue={setCustomPlate}
            selectedId={selectedPlateId}
            setSelectedId={setSelectedPlateId}
            partOfKit={platePartOfKit}
            setPartOfKit={setPlatePartOfKit}
            fetchOptions={catalogApi.getPlates}
            testID="plate-dropdown"
            openDropdown={openDropdown}
            setOpenDropdown={setOpenDropdown}
            dropdownId="plate-dropdown"
            onFocus={() => {
              // Scroll to show the input field above the keyboard
              setTimeout(() => {
                scrollViewRef.current?.scrollTo({ y: 200, animated: true });
              }, 100);
            }}
          />

          <PhotoSection photos={photos} setPhotos={setPhotos} onUploadingChange={setIsUploading} />

          <View style={styles.buttonContainer}>
            <TouchableOpacity 
              style={[styles.nextButton, isUploading && styles.nextButtonDisabled]}
              onPress={handleNext}
              activeOpacity={0.8}
              disabled={isUploading}
              testID="next-step-button"
            >
              <LinearGradient
                colors={isUploading ? colors.gradientDisabled : colors.gradientPrimary}
                style={styles.nextButtonGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
              >
                <View style={styles.nextButtonContent}>
                  <Text style={styles.nextButtonText}>
                    {isUploading ? 'Uploading...' : 'Continue'}
                  </Text>
                  {!isUploading && <Ionicons name="caret-forward-circle-outline" size={24} color={colors.textPrimary} style={styles.nextButtonIcon} />}
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </View>
          </LinearGradient>
        </ScrollView>
      </KeyboardAvoidingView>

      <CustomModal
        visible={showTitleRequired}
        title="Title Required"
        message="Please enter a title for your build."
        confirmText="OK"
        onlyConfirm
        onConfirm={() => setShowTitleRequired(false)}
      />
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
  keyboardContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.sm,
    flexGrow: 1,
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
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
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
    color: colors.textPrimary,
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
  inputDisabled: {
    backgroundColor: colors.surfaceSecondary,
    opacity: 0.6,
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
  buttonContainer: {
    marginTop: spacing.sm,
  },
  nextButton: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  nextButtonDisabled: {
    opacity: 0.6,
  },
  nextButtonGradient: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  nextButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nextButtonText: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: '600',
    fontSize: 18,
  },
  nextButtonIcon: {
    marginLeft: spacing.xs,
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
    top: spacing.xs,
    left: spacing.xs,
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
    borderWidth: 4,
    borderColor: colors.primary,
    borderStyle: 'dashed',
  },
  addPhotoText: {
    ...typography.h3,
    color: colors.primary,
  },
});