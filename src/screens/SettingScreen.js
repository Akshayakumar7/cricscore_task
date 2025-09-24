import { Button, StyleSheet, Text, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { logout } from '../srore/slice/authSlice';
import { useMyContext } from '../Context/MyContext';


const SettingScreen = () => {
    const { user, setUser } = useMyContext();

    const dispatch = useDispatch();

    const onPressLogout = () => {
        dispatch(logout());
    }
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text>SettingScreen</Text>

            <Text>Hello, {user} 👋</Text>
            <Button title="Login as Akshay" onPress={() => setUser("Akshay")} />
            <Button title="Logout" onPress={() => setUser("Guest")} />
            <Button title="Logout" onPress={onPressLogout} />
        </View>
    )
}

export default SettingScreen

const styles = StyleSheet.create({})