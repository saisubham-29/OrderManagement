import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import HeaderBar from '../Components/HeaderBar'
const PickedUp = () => {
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

export default PickedUp

const styles = StyleSheet.create({})