import React from 'react';

import CircleList from './CircleList.component';

const useCircles = () => {
    const idRef = React.useRef(1)
    const [circles, setCircles] = React.useState([]);
    
    const toggleCircleColor = (id) => { 
        setCircles((prev) => prev.map((circle) => circle.id === id 
            ? { 
                ...circle, 
                color: circle.color === "grey" ? "yellow" : "grey" 
            } 
            : circle 
        )); 
    };

    const addCircle = () => {
        const newGreyCircle = { id: idRef.current, color: 'grey' }; 
        idRef.current += 1;
        const newSetOfCircles = [...circles, newGreyCircle];
        setCircles(newSetOfCircles);
    }

    const totalGrey = circles.filter((c) => c.color === "grey").length; 
    const totalYellow = circles.filter((c) => c.color === "yellow").length;

    return {
        circles,
        addCircle,
        totalGrey,
        totalYellow,
        toggleCircleColor
    }
}

const CirclesContainer = () => {
    const hooks = useCircles();

    return (<CircleList {...hooks} />);
}

export default CirclesContainer;
