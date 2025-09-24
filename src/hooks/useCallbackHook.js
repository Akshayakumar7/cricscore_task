import { useCallback, useState } from 'react';
import { Button, Text, View } from 'react-native';

const UseCallbackExample = () => {
    const [count, setCount] = useState(0);
    const [otherCount, setOtherCount] = useState(0);

    // useCallback memoizes the function so it doesn't recreate on every render
    const increment = useCallback(() => {
        setCount(prev => prev + 1);
    }, []); // no dependencies, function stays the same across renders

    return (
        <View style={{ padding: 20 }}>
            <Text>Count: {count}</Text>
            <Button title="Increment Count" onPress={increment} />

            <Button title="Increment Other Count" onPress={() => setOtherCount(otherCount + 1)} />
            <Text>Other Count: {otherCount}</Text>
        </View>
    );
};

export default UseCallbackExample;
