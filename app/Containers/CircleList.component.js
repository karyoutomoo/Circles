import React from 'react';
import { FlatList, TouchableOpacity, Text, View } from 'react-native';

import SingleCircle from './SingleCircle/SingleCircle.component';

import styles from './CircleList.styles';

const onPress = (props) => () => {
    props.addCircle();
}

const renderItem = (props) => ({ item }) => (
  <SingleCircle 
    id={item.id} 
    color={item.color} 
    toggleCircleColor={props.toggleCircleColor} 
  />
);


const renderTotalCircleInfo = ({ totalYellow, totalGrey }) => {
    const total = totalYellow + totalGrey;

    return(
    <View style={styles.infoBox}>
        <Text>Yellow: {totalYellow}</Text>
        <Text>Grey: {totalGrey}</Text>
        <Text>Total: {total}</Text>
    </View>
)}

const renderList = (props) => (
    <FlatList
        data={props.circles}
        renderItem={renderItem(props)}
        keyExtractor={item => `circle-${item.id}`}
        numColumns={2}
    />
)

const shouldRenderList = (props) => props.circles.length > 0;

const renderButton = (props) => (
        <TouchableOpacity style={styles.button} onPress={onPress(props)}>
            <Text>Add Circle</Text>
        </TouchableOpacity>
)

const CircleList = (props) => (
    <View style={styles.container}>
        {shouldRenderList(props) && renderList(props)}
        {renderTotalCircleInfo(props)}
        {renderButton(props)}
    </View>  
);

export default CircleList;