import { useMemo, useState } from 'react';
import { Button, Text, TextInput, View } from 'react-native';

const FactorialExample = () => {
    const [number, setNumber] = useState(1);
    const [count, setCount] = useState(0);

    // useMemo caches the factorial result
    const factorial = useMemo(() => {
        console.log('Calculating factorial...');
        let result = 1;
        for (let i = 1; i <= number; i++) {
            result *= i;
        }
        return result;
    }, [number]); // recalculates only when 'number' changes

    return (
        <View style={{ padding: 20 }}>
            <Text>Enter Number:</Text>
            <TextInput
                style={{
                    borderWidth: 1,
                    borderColor: '#ccc',
                    padding: 5,
                    marginVertical: 10,
                    width: 100,
                }}
                keyboardType="numeric"
                value={number.toString()}
                onChangeText={text => setNumber(Number(text))}
            />

            <Text>Factorial: {factorial}</Text>

            <Button title="Increment Count" onPress={() => setCount(count + 1)} />
            <Text>Other State (count): {count}</Text>
        </View>
    );
};

export default FactorialExample;
