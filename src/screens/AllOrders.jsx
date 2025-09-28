import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native'

const AllOrders = () => {
  const navigation = useNavigation()
  const [selected, setSelected] = useState('All Orders')

  const buttons = [
    { label: 'All Orders', screen: 'AllOrders' },
    { label: 'Fresh Orders', screen: 'FreshOrder' },
    { label: 'Preparing', screen: 'Preparing' },
    { label: 'Picked Up', screen: 'PickedUp' },
    { label: 'Delivered', screen: 'Delivered' },
  ]

  return (
    <View style={styles.container}>
      <Text style={styles.topTitle}>Dashboard</Text>

      <View style={styles.buttonBar}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {buttons.map(({ label, screen }) => (
            <Pressable
              key={label}
              onPress={() => {
                setSelected(label)           // Update selected button
                navigation.navigate(screen)   // Navigate to the screen
              }}
              style={[
                styles.navButton,
                selected === label && styles.navButtonSelected,
              ]}
            >
              <Text
                style={[
                  styles.buttonText,
                  selected === label && styles.buttonTextSelected,
                ]}
              >
                {label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </View>
  )
}

export default AllOrders

const styles = StyleSheet.create({
  container: {
    height: '100%',
    marginTop: 40,
    flex: 1,
    backgroundColor: '#ffffff',
  },
  topTitle: {
    height: 30,
    fontSize: 20,
    fontWeight: '600',
    color: '#000000',
    marginTop: 10,
    marginLeft: 20,
  },
  buttonBar: {
    height: 60,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    marginHorizontal: 10,
    paddingVertical: 10,
  },
  scrollContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  navButton: {
    backgroundColor: '#fff5e0',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 40,
    elevation: 3,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#f6e5c9ff',
  },
  navButtonSelected: {
    backgroundColor: '#fbc569ff',
    borderColor: '#ffa100',
    elevation: 6,
    shadowColor: '#ffa100',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  buttonText: {
    fontSize: 14,
    color: '#ffa100',
    fontWeight: '500',
  },
  buttonTextSelected: {
    color: '#ffffff',
    fontWeight: '600',
  },
})
