import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import HeaderBar from '../Components/HeaderBar'
import { SafeAreaProvider } from 'react-native-safe-area-context'

const Delivered = () => {
  return (
    <SafeAreaProvider>
      <View style={{height: '100%',
    marginTop: 40,
    flex: 1,
    backgroundColor: '#ffffff',}}>
        <HeaderBar/>
      </View>
      
    </SafeAreaProvider>
  )
}

export default Delivered

const styles = StyleSheet.create({})