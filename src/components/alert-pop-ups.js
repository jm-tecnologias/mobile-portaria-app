import {
    Alert,
    Platform,
} from 'react-native';

export function exibirAlerta(titulo, mensagem) {
    if (Platform.OS === 'web') {
        // Se for Web, usa o alert padrão do navegador
        alert(`${titulo}\n\n${mensagem}`);
    } else {
        // Se for Mobile (iOS/Android), usa o Alert do React Native
        Alert.alert(titulo, mensagem);
    }
};