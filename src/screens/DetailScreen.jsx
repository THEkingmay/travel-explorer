import {
  View,
  Text,
  Image,
  StyleSheet,
  Alert,
} from 'react-native'
import globalStyle from '../../global_style'

import ActionButton from '../components/ActionButton'

export default function DetailScreen({ route }) {
  const { title, description, location, imageUri } = route.params

  const handleBooking = () => {
    Alert.alert(
      'จองสำเร็จ 🎉',
      `คุณได้จอง ${title} เรียบร้อยแล้ว`,
      [{ text: 'ตกลง' }]
    )
  }

  return (
    <View style={globalStyle.container}>
      {/* Image */}
      <Image
        source={{ uri: imageUri }}
        style={styles.image}
      />

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.location}>📍 {location}</Text>

        <Text style={styles.sectionTitle}>รายละเอียด</Text>
        <Text style={styles.description}>{description}</Text>

        <ActionButton title={'จองเลย'} onPress={handleBooking}/>
      </View>

    </View>
  )
}


const styles = StyleSheet.create({
  image: {
    
    width: '95%',
    height: 300,
    borderRadius : 20 ,
    marginHorizontal : 50 ,
    elevation: 5 , 
  },

  content: {
    width : '90%' , 
    marginTop : 10 ,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius : 20 ,
    elevation : 6 , 
    marginTop : -30
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  location: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },

  description: {
    fontSize: 16,
    color: '#444',
    lineHeight: 24,
    marginBottom: 24,
  },

})
