import { View, Text, Pressable, Image, StyleSheet } from 'react-native'

export default function PlaceCard({
  title,
  location,
  imageUri,
  onPress
}) {

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <Image
        source={{ uri: imageUri }}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.location}>{location}</Text>
      </View>
    </Pressable>
  )
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    margin: 12,
    overflow: 'hidden',
    elevation : 6 ,
    shadowRadius: 6,
  },

  pressed: {
    opacity: 0.85,
  },

  image: {
    width: '100%',
    height: 160,
  },

  info: {
    padding: 12,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  location: {
    fontSize: 14,
    color: '#000000ff',
    marginTop: 4,
  },
})
