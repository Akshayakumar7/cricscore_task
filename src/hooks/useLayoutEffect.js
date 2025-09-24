import React, { useState, useRef, useLayoutEffect } from 'react';
import { View, Text, Button } from 'react-native';

const UseLayoutEffectExample = () => {
  const [width, setWidth] = useState(0);
  const boxRef = useRef(null);

  useLayoutEffect(() => {
    // Runs **synchronously after DOM mutations but before painting**
    if (boxRef.current) {
      boxRef.current.measure((x, y, w, h) => {
        setWidth(w);
      });
    }
  }, []); // empty dependency → runs once after first render

  return (
    <View style={{ padding: 20 }}>
      <View
        ref={boxRef}
        style={{ width: 200, height: 100, backgroundColor: 'skyblue', marginBottom: 10 }}
      />
      <Text>Box width: {width}</Text>
      <Button title="Change Width" onPress={() => setWidth(width + 10)} />
    </View>
  );
};

export default UseLayoutEffectExample;
