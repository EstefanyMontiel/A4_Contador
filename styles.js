    import { StyleSheet } from 'react-native';

    const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F4F6F7',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 25,
        color: '#2C3E50',
        textAlign: 'center',
    },
    input: {
        height: 50,
        width: '80%',
        borderColor: '#BDC3C7',
        borderWidth: 1,
        borderRadius: 10,
        paddingHorizontal: 15,
        backgroundColor: '#FFFFFF',
        marginBottom: 20,
        fontSize: 18,
        textAlign: 'center',
    },
    counterText: {
        fontSize: 20,
        fontWeight: '600',
        color: '#34495E',
        marginBottom: 25,
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '80%',
    },
    button: {
        flex: 1,
        marginHorizontal: 5,
        borderRadius: 10,
        overflow: 'hidden',
    },
    });

    export default styles;
