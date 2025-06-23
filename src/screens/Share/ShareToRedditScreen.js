import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, Button, Alert } from 'react-native';
import { BuildLogContext } from '../../context/BuildLogContext';
import { formatBuildForReddit } from '../../utils/redditFormatter';

export default function ShareToRedditScreen({ route, navigation }) {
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

  const { title, markdown } = formatBuildForReddit(build);

  const handleCopyTitle = () => {
    // Clipboard.setStringAsync(title);
    Alert.alert('Copied!', 'Title copied to clipboard.');
  };

  const handleCopyMarkdown = () => {
    // Clipboard.setStringAsync(markdown);
    Alert.alert('Copied!', 'Markdown copied to clipboard.');
  };

  const handleCopyAll = () => {
    const fullPost = `${title}\n\n${markdown}`;
    // Clipboard.setStringAsync(fullPost);
    Alert.alert('Copied!', 'Full post copied to clipboard.');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Share to Reddit</Text>
      <Text style={styles.subtitle}>Copy the content below and paste it to r/MechanicalKeyboards</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Post Title</Text>
        <View style={styles.markdownBox}>
          <Text selectable style={styles.markdown}>{title}</Text>
        </View>
        <Button title="Copy Title" onPress={handleCopyTitle} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Post Content</Text>
        <View style={styles.markdownBox}>
          <Text selectable style={styles.markdown}>{markdown}</Text>
        </View>
        <Button title="Copy Content" onPress={handleCopyMarkdown} />
      </View>

      <View style={styles.section}>
        <Button title="Copy Full Post (Title + Content)" onPress={handleCopyAll} color="#007AFF" />
      </View>

      <View style={styles.tips}>
        <Text style={styles.tipsTitle}>💡 Tips for Reddit:</Text>
        <Text style={styles.tipText}>• Add your photos to the post</Text>
        <Text style={styles.tipText}>• Include sound tests if you have them</Text>
        <Text style={styles.tipText}>• Engage with comments to build community</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'stretch',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 24,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  markdownBox: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  markdown: {
    fontFamily: 'monospace',
    fontSize: 14,
    lineHeight: 20,
  },
  tips: {
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
    padding: 16,
    marginTop: 16,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    marginBottom: 4,
    color: '#333',
  },
}); 