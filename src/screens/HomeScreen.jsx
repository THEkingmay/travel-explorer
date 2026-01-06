import {View , FlatList} from 'react-native'
import globalStyle from '../../global_style'
import PlaceCard from '../components/PlaceCard';
 
const places = [
  {
    id: 1,
    title: 'Doi Inthanon',
    location: 'Chiang Mai, Thailand',
    imageUri: 'https://picsum.photos/seed/mountain/400/300',
    description: 'ยอดเขาที่สูงที่สุดในประเทศไทย อากาศหนาวเย็นตลอดปี'
  },
  {
    id: 2,
    title: 'Grand Palace',
    location: 'Bangkok, Thailand',
    imageUri: 'https://picsum.photos/seed/temple/400/300',
    description: 'วัดพระแก้วและพระบรมมหาราชวัง สถาปัตยกรรมที่งดงามที่สุด'
  },
  {
    id: 3,
    title: 'Railay Beach',
    location: 'Krabi, Thailand',
    imageUri: 'https://loremflickr.com/400/300/beach',
    description: 'ชายหาดที่สวยงาม ล้อมรอบด้วยภูเขาหินปูน'
  }
]


export default function HomeScreen({navigation}){
    return(
        <View style={globalStyle.container}>
            <FlatList
              style={{width :'100%'}}
              data={places}
              renderItem={({item})=>(
                  <PlaceCard 
                  key={item.id} 
                  title={item.title} 
                  location={item.location}
                  imageUri={item.imageUri}  
                  description={item.description}   
                  onPress={()=>navigation.navigate('detail' , {title : item.title , location : item.location , imageUri : item.imageUri , description : item.description})}
                  />
              )}
            />
        </View>
    )
}