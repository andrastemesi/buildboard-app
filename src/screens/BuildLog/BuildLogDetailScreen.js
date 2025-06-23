import React, { useContext } from 'react';
import { View, Text, StyleSheet, Button, Image, ScrollView, TouchableOpacity } from 'react-native';
import { BuildLogContext } from '../../context/BuildLogContext';

export default function BuildLogDetailScreen({ route, navigation }) {
  const { buildLogs } = useContext(BuildLogContext);
  const { buildId } = route.params;
  const build = buildLogs.find(b => b.id === buildId);

  if (!build) {
    return (
      <View style={styles.center}>
        <Text>Build not found.</Text>
      </View>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Recently added';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.title}>{build.title}</Text>
        <Text style={styles.date}>{formatDate(build.createdAt)}</Text>
      </View>

      {/* Photo Gallery */}
      <View style={styles.photoSection}>
        <Text style={styles.sectionTitle}>Photos</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.photoScroll}>
          {build.photos.map((photo, idx) => (
            <View key={idx} style={styles.photoContainer}>
              <Image source={photo} style={styles.photo} />
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Build Specifications */}
      <View style={styles.specsSection}>
        <Text style={styles.sectionTitle}>Build Specifications</Text>
        
        <View style={styles.specItem}>
          <Text style={styles.specLabel}>Case</Text>
          <Text style={styles.specValue}>{build.case}</Text>
        </View>
        
        <View style={styles.specItem}>
          <Text style={styles.specLabel}>PCB</Text>
          <Text style={styles.specValue}>{build.pcb}</Text>
        </View>
        
        <View style={styles.specItem}>
          <Text style={styles.specLabel}>Plate</Text>
          <Text style={styles.specValue}>{build.plate}</Text>
        </View>
        
        <View style={styles.specItem}>
          <Text style={styles.specLabel}>Switches</Text>
          <Text style={styles.specValue}>{build.switches}</Text>
        </View>
        
        <View style={styles.specItem}>
          <Text style={styles.specLabel}>Keycaps</Text>
          <Text style={styles.specValue}>{build.keycaps}</Text>
        </View>
      </View>

      {/* Notes Section */}
      {build.notes && (
        <View style={styles.notesSection}>
          <Text style={styles.sectionTitle}>Notes & Modifications</Text>
          <View style={styles.notesContainer}>
            <Text style={styles.notesText}>{build.notes}</Text>
          </View>
        </View>
      )}

      {/* Action Buttons */}
      <View style={styles.actionSection}>
        <View style={styles.buttonRow}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.editButton]}
            onPress={() => navigation.navigate('BuildLogEdit', { buildId })}
          >
            <Text style={styles.editButtonText}>Edit Build</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, styles.shareButton]}
            onPress={() => navigation.navigate('ShareToReddit', { buildId })}
          >
            <Text style={styles.shareButtonText}>Share to Reddit</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    backgroundColor: '#fff',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  date: {
    fontSize: 16,
    color: '#666',
  },
  photoSection: {
    backgroundColor: '#fff',
    padding: 20,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  photoScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  photoContainer: {
    marginRight: 16,
  },
  photo: {
    width: 200,
    height: 150,
    borderRadius: 12,
  },
  specsSection: {
    backgroundColor: '#fff',
    padding: 20,
    marginTop: 8,
  },
  specItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  specLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  specValue: {
    fontSize: 16,
    color: '#666',
    flex: 2,
    textAlign: 'right',
  },
  notesSection: {
    backgroundColor: '#fff',
    padding: 20,
    marginTop: 8,
  },
  notesContainer: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  notesText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
  },
  actionSection: {
    backgroundColor: '#fff',
    padding: 20,
    marginTop: 8,
    marginBottom: 20,
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: '#f8f9fa',
    borderWidth: 1,
    borderColor: '#dee2e6',
  },
  shareButton: {
    backgroundColor: '#007AFF',
  },
  editButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  shareButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
}); 