import React from 'react'
import { Text, View,StyleSheet, FlatList } from 'react-native'
import { Color } from 'react-native/types_generated/Libraries/Animated/AnimatedExports'


const AllItems = ({data}) => {
  return (
    <View >
        <View style={styles.headingContainer} >
            <Text style={styles.headingText} >Items</Text>
             <Text style={styles.headingText}>Quantity</Text> 
        </View>

          <FlatList
          contentContainerStyle={{gap:10}}
          data={data}
          keyExtractor={(item)=>item.id}
            renderItem={({item})=>(
               <View style={[styles.itemContainer,{backgroundColor: item.quantity<=15? '#FFCCCC':"#D7F6BF" }]} >
                  <Text style={styles.itemText} >{item.name}</Text>
                  <Text style={[styles.itemText]}>{item.quantity}</Text>
               </View>
            )}
        
        />

    
        
    </View>
  )
}

export default AllItems
const styles=StyleSheet.create({
headingContainer:{
    flexDirection:'row',
    justifyContent:'space-between',
    paddingHorizontal:15,
    marginBottom:10,
},

headingText:{
    fontWeight:"500",
    fontSize:16,
},

itemContainer:{ 
    paddingVertical:10,
    flexDirection:'row',
    justifyContent:'space-between',
    paddingHorizontal:15,
    borderRadius:10

},
itemText:{
    fontWeight:"400",
    fontSize:15,
},




})