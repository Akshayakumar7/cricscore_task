import { Button, StyleSheet, Text, View } from 'react-native'

const HomeScreen = ({ navigation }) => {
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text>HomeScreen</Text>
            <Button title='To Setting' onPress={() => navigation.navigate("Setting")} />
        </View>
    )
}

export default HomeScreen

const styles = StyleSheet.create({})