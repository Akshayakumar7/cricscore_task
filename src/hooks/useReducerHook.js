import { useReducer } from 'react'
import { Button, StyleSheet, Text, View } from 'react-native'


const reducer = (state, action) => {
    switch (action.type) {
        case "INCREMENR": {
            return { count: state.count + 1 }
        }
        case "DECREMENT": {
            return { count: state.count - 1 }
        }
        case "RESET": {
            return { count: 0 }
        }
        default:
            return { count: 0 }
    }

}

const UseReducerExample = () => {
    const [state, dispatch] = useReducer(reducer, { count: 0 })
    return (
        <View>
            <Text>useReducerHook {state.count}</Text>
            <Button title='Increment' onPress={() => dispatch({ type: "INCREMENT" })} />
            <Button title='Decrement' onPress={() => dispatch({ type: "DECREMENT" })} />
            <Button title='Reset' onPress={() => dispatch({ type: "RESET" })} />
        </View>
    )
}

export default UseReducerExample

const styles = StyleSheet.create({})


















// import React, { useReducer } from 'react';
// import { View, TextInput, Button, Text, StyleSheet } from 'react-native';

// // Step 1: Define initial state
// const initialState = {
//   email: '',
//   password: '',
//   error: ''
// };

// // Step 2: Define reducer function
// const reducer = (state, action) => {
//   switch (action.type) {
//     case 'SET_EMAIL':
//       return { ...state, email: action.payload };
//     case 'SET_PASSWORD':
//       return { ...state, password: action.payload };
//     case 'SET_ERROR':
//       return { ...state, error: action.payload };
//     case 'RESET_FORM':
//       return initialState;
//     default:
//       return state;
//   }
// };

// const FormWithReducer = () => {
//   const [state, dispatch] = useReducer(reducer, initialState);

//   const handleSubmit = () => {
//     if (!state.email || !state.password) {
//       dispatch({ type: 'SET_ERROR', payload: 'All fields are required' });
//     } else {
//       // handle form submission
//       console.log('Form Data:', state);
//       dispatch({ type: 'RESET_FORM' });
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <TextInput
//         placeholder="Email"
//         value={state.email}
//         onChangeText={(text) => dispatch({ type: 'SET_EMAIL', payload: text })}
//         style={styles.input}
//       />
//       <TextInput
//         placeholder="Password"
//         value={state.password}
//         secureTextEntry
//         onChangeText={(text) => dispatch({ type: 'SET_PASSWORD', payload: text })}
//         style={styles.input}
//       />
//       {state.error ? <Text style={styles.error}>{state.error}</Text> : null}
//       <Button title="Submit" onPress={handleSubmit} />
//     </View>
//   );
// };

// export default FormWithReducer;

// const styles = StyleSheet.create({
//   container: { padding: 16 },
//   input: { borderWidth: 1, borderColor: '#ccc', marginBottom: 12, padding: 8, borderRadius: 5 },
//   error: { color: 'red', marginBottom: 12 },
// });
