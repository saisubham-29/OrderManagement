// src/components/HeaderBar.js
import React, { useRef, useEffect } from 'react'
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native'
import { useNavigation, useRoute } from '@react-navigation/native'

const HeaderBar = () => {
  const navigation = useNavigation()
  const route = useRoute()

  const scrollRef = useRef()
  const buttonRefs = useRef({})

  const buttons = [
    { label: 'All Orders', screen: 'AllOrders' },
    { label: 'Fresh Orders', screen: 'FreshOrder' },
    { label: 'Preparing', screen: 'Preparing' },
    { label: 'Picked Up', screen: 'PickedUp' },
    { label: 'Delivered', screen: 'Delivered' },
  ]

  // Scroll to active button on route change
  useEffect(() => {
    const activeButton = buttonRefs.current[route.name]
    if (activeButton && scrollRef.current) {
      activeButton.measureLayout(
        scrollRef.current,
        (x, y, width, height) => {
          scrollRef.current.scrollTo({ x: x - 20, animated: false }) // instant scroll
        }
      )
    }
  }, [route.name])

  return (
    <View>
      <Text style={styles.topTitle}>Dashboard</Text>

      <View style={styles.buttonBar}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          ref={scrollRef}
        >
          {buttons.map(({ label, screen }) => {
            const isActive = route.name === screen
            return (
              <Pressable
                key={label}
                ref={(ref) => (buttonRefs.current[screen] = ref)}
                onPress={() => navigation.navigate(screen)}
                style={[styles.navButton, isActive && styles.navButtonSelected]}
              >
                <Text style={[styles.buttonText, isActive && styles.buttonTextSelected]}>
                  {label}
                </Text>
              </Pressable>
            )
          })}
        </ScrollView>
      </View>
    </View>
  )
}

export default HeaderBar

const styles = StyleSheet.create({
  topTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#000',
    marginTop: 10,
    marginLeft: 20,
  },
  buttonBar: {
    backgroundColor: '#fff',
    borderRadius: 10,
    marginHorizontal: 10,
    paddingVertical: 10,
    marginTop: 5,
  },
  scrollContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  navButton: {
    backgroundColor: '#fff5e0', // light orange tint
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 40,
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#f6e5c9ff',
  },
  navButtonSelected: {
    backgroundColor: '#fbc569ff', // filled orange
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
    color: '#fff',
    fontWeight: '600',
  },
})
