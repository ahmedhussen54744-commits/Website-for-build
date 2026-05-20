import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { useFontSize } from '@/contexts/FontSizeContext';

interface SystemRequirementsProps {
  requirements: string;
}

export const SystemRequirements: React.FC<SystemRequirementsProps> = ({
  requirements,
}) => {
  const { theme } = useTheme();
  const { scale } = useFontSize();
  const [expanded, setExpanded] = useState<boolean>(false);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
      <TouchableOpacity
        style={styles.header}
        onPress={() => setExpanded(!expanded)}
        activeOpacity={0.7}
      >
        <Text style={[styles.headerText, { color: theme.colors.text, fontSize: 15 * scale }]}>
          System Requirements
        </Text>
        <Text style={[styles.chevron, { color: theme.colors.textMuted }]}>
          {expanded ? '\u25B2' : '\u25BC'}
        </Text>
      </TouchableOpacity>
      {expanded && (
        <View style={[styles.body, { borderTopColor: theme.colors.border }]}>
          <Text style={[styles.requirements, { color: theme.colors.textSecondary, fontSize: 13 * scale }]}>
            {requirements}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    borderWidth: 1,
    marginVertical: 12,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  headerText: {
    fontWeight: '700',
  },
  chevron: {
    fontSize: 14,
  },
  body: {
    padding: 16,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  requirements: {
    fontFamily: 'monospace',
    lineHeight: 20,
  },
});
