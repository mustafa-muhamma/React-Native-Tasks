import { Image, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

export default function App() {
  const { width, height } = useWindowDimensions();

  return (

    <View style={styles.container}>
      <ScrollView
        pagingEnabled
        horizontal

      >
        <Image source={require('../../assets/images/slider1.jpg')}
          style={{ width, height }}
          resizeMode='cover'
        >
        </Image>
        <Image source={require('../../assets/images/slider2.jpg')}
          style={{ width, height }}
          resizeMode='cover'
        >
        </Image>
        <Image source={require('../../assets/images/slider3.jpg')}
          style={{ width, height }}
          resizeMode='cover'
        >

        </Image>
      </ScrollView>
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});