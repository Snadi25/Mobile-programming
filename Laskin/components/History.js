import { View, Text, FlatList, StyleSheet } from 'react-native';

export default function History({ route }) {

    const { history } = route.params;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>History</Text>
            <FlatList
                data={history}
                renderItem={({ item }) => <Text style={styles.text}>{item.text}</Text>}
                keyExtractor={item => item.key}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 20
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10
    },
    text: {
        fontSize: 18
    }
});