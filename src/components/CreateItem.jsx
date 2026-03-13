import React, { useState } from 'react'
import { Text, View ,TextInput,StyleSheet, Pressable, FlatList} from 'react-native'


const CreateItem = ({data,setData}) => {
  const [itemName,setItemName]=useState("");
  const [itemQuantity,setItemQuantity]=useState(0);
  const [isEdit,setEdit]=useState(false);
  const [editItemId,setEditItemId]=useState(-1);
  function deleteItem(id){
    setData(data.filter((item)=>item.id!==id))
  }

  function editItem(item){
    setItemName(item.name);
    
    setEdit(true);
    setEditItemId(item.id);
  }

  function handleUpdate(){
    const newData=data.map((item)=>(
        item.id==editItemId? {...item, name: itemName, quantity: itemQuantity}:item
    )

    

    )

    setData(newData);
    setEdit(false);
    setItemName("");
    setItemQuantity(0);
  }

  function handleCreate(){
    if(itemName.trim()=="" || itemQuantity<=0){
     
        return;
    }

   
        const newItem={
            id: Date.now(), 
            name: itemName,
            quantity: itemQuantity
        }
         
        setData([...data, newItem]); 
            
       setItemName("");
       setItemQuantity(0);        
  }[
          {id:1,name:"Item 1",quantity:50},
          {id:2,name:"Item 2",quantity:18},
          {id:3,name:"Item 3",quantity:15},
          {id:4,name:"Item 4",quantity:10},
          {id:5,name:"Item 5",quantity:44},    
  
      ]
  
  return (
   <View>
     <TextInput
      placeholder='Enter an item name...'
      placeholderTextColor="#999"
      style={styles.input}
      value={itemName}
      onChangeText={setItemName}
     />
     <TextInput
      placeholder= {isEdit? "Update item quantity...":"Enter item quantity..."}
        placeholderTextColor="#999"
      style={styles.input}

      value={itemQuantity.toString()}
      onChangeText={(text) => setItemQuantity(parseInt(text) || 0)}
     />

     <Pressable style={styles.button} onPress={ isEdit? handleUpdate :  handleCreate}  >
        <Text style={styles.btnText} >{isEdit? "EDIT ITEM IN STOCK" : "ADD ITEM IN STOCK"}</Text>
        </Pressable>


         <View style={{marginTop:10}}>
         <View style={styles.headingContainer} >
                    <Text style={styles.headingText} >All Items in the stock</Text>
                  
                </View>
        
                  <FlatList
                  contentContainerStyle={{gap:10}}
                  data={data}
                  keyExtractor={(item)=>item.id}
                    renderItem={({item})=>(
                       <View style={[styles.itemContainer,{backgroundColor: item.quantity<=15? '#FFCCCC':"#D7F6BF" }]} >
                          <Text style={styles.itemText} >{item.name}</Text>
                          <Text style={[styles.itemText]}>{item.quantity}</Text> 
<View style={{flexDirection:'row',gap:7}} >
                            <Pressable onPress={()=>editItem(item)} >
                          <Text style={styles.itemText} >Edit</Text>
                          </Pressable>
                          <Pressable onPress={()=>deleteItem(item.id)} > <Text style={[styles.itemText]}>Delete</Text> </Pressable>
                         
                       </View>
                       </View>
                    )}
                
                />
                </View>
    </View>
  )
}

export default CreateItem
const styles=StyleSheet.create({
    input:{
        borderWidth:1.5,
        borderColor:"#72C37AFF",
        borderRadius:7,
        padding:10,
        marginVertical:10
    },
    button:{
        backgroundColor:"#CABFEEFF",
        paddingHorizontal:15,
        paddingVertical:10, 
        justifyContent:"center",
        borderRadius:7,
        marginVertical:10
    }, 
    btnText:{
        color:"white",
        fontWeight:"bold",
        fontSize:15,
        textAlign:"center"
    },

    headingContainer:{
    flexDirection:'row',
    justifyContent:'space-between',
    paddingHorizontal:15,
    marginBottom:10,
},

headingText:{
    fontWeight:"500",
    fontSize:16,

marginBottom:10,
},

itemContainer:{ 
    paddingVertical:10,
    flexDirection:'row',
    gap:10,
    justifyContent:'space-between',
    paddingHorizontal:15,
    borderRadius:10

},
itemText:{
    fontWeight:"400",
    fontSize:15,
},

})