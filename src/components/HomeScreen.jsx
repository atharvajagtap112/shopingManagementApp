import React, { useState } from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import AllItems from './AllItems'
import CreateItem from './CreateItem'

const HomeScreen = () => {
   
    const [view,setView]=useState(0)
    const [data,setData]=useState([
        {id:1,name:"Item 1",quantity:50},
        {id:2,name:"Item 2",quantity:18},
        {id:3,name:"Item 3",quantity:15},
        {id:4,name:"Item 4",quantity:10},
        {id:5,name:"Item 5",quantity:44},    

    ])
  return (
  <View style={styles.container}>
    <Text style={styles.title}>Dashboard</Text>

    <View style={styles.buttonContainer}>
        <Pressable  style={[styles.button, view==0?{backgroundColor:"#72C37AFF"}:null]} onPress={()=>setView(0)}>
            <Text style={[styles.btnText, view==0?{color:"white"}:null ]}>All Items</Text>
        </Pressable>
        <Pressable  style={[styles.button, view==1?{backgroundColor:"#72C37AFF"}:null]} onPress={()=>setView(1)}>
            <Text style={[styles.btnText, view==1?{color:"white"}:null ]}>Low Stock</Text>
        </Pressable>
        <Pressable  style={[styles.button, view==2?{backgroundColor:"#72C37AFF"}:null]} onPress={()=>setView(2)}  >
            <Text style={[styles.btnText, view==2?{color:"white"}:null ]}>Create</Text>
        </Pressable>

    </View>
    
        {view==0&& <AllItems data={data} />}
        {view==1&& <AllItems data={data.filter(item=>item.quantity<=15)} />}
        {view==2&& <CreateItem data={data} setData={setData} />}
  </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    container:{
        width: '100%',
        height: '100%',
        padding:"4%",
        backgroundColor: '#fff',
    },

    title:{
     fontSize: 24,
     fontWeight: 'bold',
   marginVertical: 10,
     color: '#333',
     
    },

    buttonContainer:{
        flexDirection: 'row',
        marginVertical: 10,
        gap: 10,
    }
,
    button:{
      borderColor:'#72C37AFF',
      borderRadius:50,
      borderWidth:0.8,
      paddingHorizontal: 10,
        
      paddingVertical: 3.5,
    },

    btnText:{
        color: '#72C37AFF',
        fontSize:12
    }

     

});