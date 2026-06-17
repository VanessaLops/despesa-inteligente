import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { COLORS } from '../../../theme/colors'

export function AuthDivider() {
  return (
    <View style={styles.divider}>
      <View style={styles.line} />
      <Text style={styles.text}>ou</Text>
      <View style={styles.line} />
    </View>
  )
}

const styles = StyleSheet.create({
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 32,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.gray200,
  },
  text: {
    marginHorizontal: 12,
    fontSize: 13,
    color: COLORS.gray500,
    fontWeight: '600',
  },
})
