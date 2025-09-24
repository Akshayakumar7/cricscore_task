import { useEffect, useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { login } from '../srore/slice/authSlice';

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useDispatch();

    const handleLogin = () => {
        // normally you would call API here
        dispatch(login({ email }));
    };


    const getUser = async () => {
        try {
            const data = await fetch("https://dummyjson.com/products", {
                method: "GET", headers: {
                    Authorization: "token",
                    "Content-Type": "Application/json"
                }
            })
            const updatedData = await data.json();
            console.log("data", updatedData)
        } catch (error) {
            console.log("first", error)
        }
    }


    useEffect(() => {
        getUser()
    }, [])

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>
            <TextInput placeholder="Email" style={styles.input} value={email} onChangeText={setEmail} />
            <TextInput placeholder="Password" secureTextEntry style={styles.input} value={password} onChangeText={setPassword} />
            <Button title="Login" onPress={handleLogin} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', padding: 20 },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
    input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 8, marginBottom: 12 },
});
