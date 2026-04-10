import React from 'react';
import { View, Text } from 'react-native';

import { styles } from './RodapeStyle';

export function rodape() {
  return (
    <View style={styles.container}>
        <Text>Rodapé</Text>
    </View>
  );
}