import React from 'react';
import { View, TouchableOpacity } from 'react-native';

import styles from '../CircleList.styles';

const onPress = (props, id) => () => { 
  props.toggleCircleColor(id); 
};

const SingleCircle = (props) => {
    const { id, color } = props;

    return (
        <TouchableOpacity onPress={onPress(props, id)}>
            <View style={styles.circle(color)}/>
        </TouchableOpacity>
    );
}

export default SingleCircle;