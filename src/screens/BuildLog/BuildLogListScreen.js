import React, { useContext } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Button } from 'react-native';
import { BuildLogContext } from '../../context/BuildLogContext';

export default function BuildLogListScreen({ navigation }) {
  const { buildLogs } = useContext(BuildLogContext);

  const renderBuildItem = ({ item }) => (
    <TouchableOpacity
      style={styles.item}
      onPress={() => navigation.navigate('BuildLogDetail', { buildId: item.id })}
    >
      <View style={styles.itemHeader}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemDate}>
          {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Recently added'}
        </Text>
      </View>
      
      <View style={styles.itemSpecs}>
        <Text style={styles.itemSpec}>
          <Text style={styles.specLabel}>Case:</Text> {item.case}
        </Text>
        <Text style={styles.itemSpec}>
          <Text style={styles.specLabel}>Switches:</Text> {item.switches}
        </Text>
        <Text style={styles.itemSpec}>
          <Text style={styles.specLabel}>Keycaps:</Text> {item.keycaps}
        </Text>
      </View>
      
      {item.notes && (
        <Text style={styles.itemNotes} numberOfLines={2}>
          {item.notes}
        </Text>
      )}
      
      <View style={styles.itemFooter}>
        <Text style={styles.photoCount}>
          📸 {item.photos.length} photo{item.photos.length !== 1 ? 's' : ''}
        </Text>
        <Text style={styles.viewDetails}>View Details →</Text>
      </View>
    </TouchableOpacity>
  );

  const EmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyTitle}>No Builds Yet</Text>
      <Text style={styles.emptySubtitle}>
        Start documenting your mechanical keyboard collection!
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
        <Text style={styles.headerTitle}>My Keebs</Text>
        <Text style={styles.headerSubtitle}>
          {buildLogs.length} build{buildLogs.length !== 1 ? 's' : ''} in your collection
        </Text>
      </View>

      {buildLogs.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          <View style={styles.addButtonContainer}>
            <TouchableOpacity 
              style={styles.addButton}
              onPress={() => navigation.navigate('BuildLogEdit')}
            >
              <Text style={styles.addButtonText}>+ Add New Build</Text>
            </TouchableOpacity>
          </View>

          <FlatList
            data={buildLogs}
            keyExtractor={item => item.id}
            renderItem={renderBuildItem}
            style={styles.list}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        </>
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
    backgroundColor: '#fff',
    padding: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
  },
  addButtonContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  addButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  item: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  itemTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  itemDate: {
    fontSize: 14,
    color: '#666',
    marginLeft: 8,
  },
  itemSpecs: {
    marginBottom: 12,
  },
  itemSpec: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  specLabel: {
    fontWeight: '600',
    color: '#333',
  },
  itemNotes: {
    fontSize: 14,
    color: '#666',
    fontStyle: 'italic',
    marginBottom: 12,
    lineHeight: 20,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  photoCount: {
    fontSize: 14,
    color: '#666',
  },
  viewDetails: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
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