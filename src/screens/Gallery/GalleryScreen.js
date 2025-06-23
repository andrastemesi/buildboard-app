import React, { useContext } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { BuildLogContext } from '../../context/BuildLogContext';

const numColumns = 2;
const screenWidth = Dimensions.get('window').width;
const imageSize = (screenWidth - 48) / numColumns; // 48 = padding + margins

export default function GalleryScreen({ navigation }) {
  const { buildLogs } = useContext(BuildLogContext);

  const renderBuildItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('BuildLogDetail', { buildId: item.id })}
    >
      <View style={styles.imageContainer}>
        <Image 
          source={item.photos[0]} 
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.imageOverlay}>
          <Text style={styles.overlayText}>View Details</Text>
        </View>
      </View>
      
      <View style={styles.buildInfo}>
        <Text style={styles.buildTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.buildSubtitle} numberOfLines={1}>
          {item.case}
        </Text>
        <Text style={styles.buildSpecs} numberOfLines={1}>
          {item.switches} • {item.keycaps}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyTitle}>No Builds Yet</Text>
      <Text style={styles.emptySubtitle}>
        Start documenting your mechanical keyboard builds!
      </Text>
      <TouchableOpacity 
        style={styles.addFirstBuildButton}
        onPress={() => navigation.navigate('BuildLogEdit')}
      >
        <Text style={styles.addFirstBuildText}>Add Your First Build</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Keebs Gallery</Text>
        <Text style={styles.headerSubtitle}>
          {buildLogs.length} build{buildLogs.length !== 1 ? 's' : ''} in your collection
        </Text>
      </View>

      {buildLogs.length === 0 ? (
        <EmptyState />
      ) : (
        <FlatList
          data={buildLogs}
          keyExtractor={item => item.id}
          numColumns={numColumns}
          renderItem={renderBuildItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    paddingBottom: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
  },
  listContainer: {
    padding: 16,
  },
  item: {
    flex: 1,
    margin: 8,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageContainer: {
    position: 'relative',
    width: '100%',
    height: imageSize,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 0,
  },
  overlayText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  buildInfo: {
    padding: 12,
  },
  buildTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333',
  },
  buildSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  buildSpecs: {
    fontSize: 12,
    color: '#999',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 24,
  },
  addFirstBuildButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  addFirstBuildText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
}); 