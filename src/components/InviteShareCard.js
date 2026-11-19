
// import React, { useRef, useState } from 'react';

// import {
//     View,
//     Text,
//     Image,
//     StyleSheet,
//     Pressable,
//     Alert,
//     ActivityIndicator,
// } from 'react-native';

// import * as FileSystem from 'expo-file-system/legacy';
// import * as Sharing from 'expo-sharing';

// import { captureRef } from 'react-native-view-shot';


// const InviteShareCard = ({ inviteData }) => {

//     const cardRef = useRef(null);
//     const imageLoadRef = useRef(null);

//     const [qrLocalUri, setQrLocalUri] = useState(null);
//     const [isSharing, setIsSharing] = useState(false);

//     // Dados reais do convite
//     const convite = inviteData || {};

//     const visitorName = convite.name || 'Visitante';
//     const visitorDate = convite.visitor_date || 'Não definida';
//     const visitorTime = convite.visitor_time || 'Não definida';

//     const remoteImageUrl = convite.qrcode_url;

//     // Aguarda que a imagem local seja carregada
//     const waitForImageLoad = () => {

//         return new Promise((resolve, reject) => {

//             const timeout = setTimeout(() => {
//                 imageLoadRef.current = null;

//                 reject(
//                     new Error('Tempo limite ao carregar o QR Code.')
//                 );
//             }, 15000);

//             imageLoadRef.current = {
//                 resolve: () => {
//                     clearTimeout(timeout);
//                     imageLoadRef.current = null;
//                     resolve();
//                 },

//                 reject: (error) => {
//                     clearTimeout(timeout);
//                     imageLoadRef.current = null;
//                     reject(error);
//                 },
//             };
//         });
//     };

//     const handleImageLoad = () => {
//         imageLoadRef.current?.resolve();
//     };

//     const handleImageError = () => {
//         imageLoadRef.current?.reject(
//             new Error('Não foi possível carregar o QR Code.')
//         );
//     };

//     // Função principal: gerar e partilhar
//     const handleShareImage = async () => {

//         if (isSharing) return;

//         try {

//             setIsSharing(true);

//             if (!remoteImageUrl) {
//                 throw new Error('URL do QR Code não encontrada.');
//             }

//             // 1. Verificar disponibilidade da partilha
//             const sharingAvailable = await Sharing.isAvailableAsync();

//             if (!sharingAvailable) {
//                 throw new Error(
//                     'A partilha não está disponível neste dispositivo.'
//                 );
//             }

//             // 2. Criar nome único para o ficheiro
//             const filename = `invite_qrcode_${Date.now()}.png`;

//             const localFileUri =
//                 `${FileSystem.cacheDirectory}${filename}`;

//             // 3. Descarregar o QR Code
//             const downloadResult = await FileSystem.downloadAsync(
//                 remoteImageUrl,
//                 localFileUri
//             );

//             if (downloadResult.status !== 200) {
//                 throw new Error('Falha ao descarregar o QR Code.');
//             }

//             // 4. Verificar se o ficheiro existe
//             const fileInfo = await FileSystem.getInfoAsync(
//                 downloadResult.uri
//             );

//             if (!fileInfo.exists || !fileInfo.size) {
//                 throw new Error('O QR Code não foi guardado corretamente.');
//             }

//             // 5. Preparar a espera pelo carregamento da imagem
//             const imageReady = waitForImageLoad();

//             // Atualizar a imagem apresentada no cartão
//             setQrLocalUri(downloadResult.uri);

//             // Aguardar a renderização da imagem
//             await imageReady;

//             // Aguardar a atualização visual do React Native
//             await new Promise(resolve => {
//                 requestAnimationFrame(() => {
//                     requestAnimationFrame(resolve);
//                 });
//             });

//             // 6. Converter o cartão completo em PNG
//             const composedImageUri = await captureRef(
//                 cardRef,
//                 {
//                     format: 'png',
//                     quality: 1,
//                     result: 'tmpfile',
//                 }
//             );

//             if (!composedImageUri) {
//                 throw new Error('Não foi possível gerar a imagem final.');
//             }

//             // 7. Partilhar a imagem composta
//             await Sharing.shareAsync(composedImageUri, {
//                 dialogTitle: `Convite de ${visitorName}`,
//                 mimeType: 'image/png',
//                 UTI: 'public.png',
//             });

//         } catch (error) {

//             console.error(
//                 'Erro ao gerar/partilhar convite:',
//                 error
//             );

//             Alert.alert(
//                 'Erro',
//                 error.message || 'Não foi possível partilhar o convite.'
//             );

//         } finally {

//             setIsSharing(false);
//         }
//     };


//     return (
//         <View style={styles.container}>

//             {/* CARTÃO QUE SERÁ CONVERTIDO EM IMAGEM */}

//             <View
//                 ref={cardRef}
//                 collapsable={false}
//                 style={styles.card}
//             >

//                 {/* Cabeçalho */}
//                 <View style={styles.header}>

//                     <Text style={styles.headerTitle}>
//                         CONVITE DE ACESSO
//                     </Text>

//                     <Text style={styles.headerSubtitle}>
//                         AUTORIZAÇÃO DE VISITA
//                     </Text>

//                 </View>

//                 {/* QR CODE */}
//                 <View style={styles.qrContainer}>

//                     {qrLocalUri ? (

//                         <Image
//                             source={{ uri: qrLocalUri }}
//                             style={styles.qrImage}
//                             resizeMode="contain"
//                             onLoad={handleImageLoad}
//                             onError={handleImageError}
//                         />

//                     ) : (

//                         <View style={styles.qrPlaceholder}>
//                             <Text style={styles.placeholderText}>
//                                 QR CODE
//                             </Text>
//                         </View>

//                     )}

//                 </View>

//                 {/* Dados do visitante */}
//                 <View style={styles.details}>

//                     <Text style={styles.label}>
//                         VISITANTE
//                     </Text>

//                     <Text style={styles.visitorName}>
//                         {visitorName}
//                     </Text>

//                     <View style={styles.separator} />

//                     <View style={styles.infoRow}>

//                         <View style={styles.infoItem}>
//                             <Text style={styles.label}>
//                                 DATA DA VISITA
//                             </Text>

//                             <Text style={styles.infoValue}>
//                                 {visitorDate}
//                             </Text>
//                         </View>

//                         <View style={styles.infoItem}>
//                             <Text style={styles.label}>
//                                 HORA
//                             </Text>

//                             <Text style={styles.infoValue}>
//                                 {visitorTime}
//                             </Text>
//                         </View>

//                     </View>

//                 </View>

//                 {/* Rodapé */}
//                 <View style={styles.footer}>

//                     <Text style={styles.footerText}>
//                         Apresente este QR Code na entrada.
//                     </Text>

//                     <Text style={styles.footerBrand}>
//                         CONVITE DIGITAL
//                     </Text>

//                 </View>

//             </View>


//             {/* BOTÃO DE PARTILHA */}

//             <Pressable
//                 style={[
//                     styles.shareButton,
//                     isSharing && styles.disabledButton,
//                 ]}
//                 onPress={handleShareImage}
//                 disabled={isSharing}
//             >

//                 {isSharing ? (

//                     <ActivityIndicator color="#FFFFFF" />

//                 ) : (

//                     <Text style={styles.shareButtonText}>
//                         Partilhar convite
//                     </Text>

//                 )}

//             </Pressable>

//         </View>
//     );
// };


// const styles = StyleSheet.create({

//     container: {
//         width: '100%',
//         alignItems: 'center',
//         paddingVertical: 15,
//     },

//     card: {
//         width: 340,
//         backgroundColor: '#FFFFFF',
//         borderRadius: 18,
//         overflow: 'hidden',
//         borderWidth: 1,
//         borderColor: '#E2E8F0',
//         elevation: 4,
//     },

//     header: {
//         backgroundColor: '#173B68',
//         paddingVertical: 24,
//         alignItems: 'center',
//     },

//     headerTitle: {
//         color: '#FFFFFF',
//         fontSize: 21,
//         fontWeight: 'bold',
//         letterSpacing: 1,
//     },

//     headerSubtitle: {
//         color: '#DCE8F5',
//         fontSize: 10,
//         marginTop: 5,
//         letterSpacing: 2,
//     },

//     qrContainer: {
//         alignItems: 'center',
//         justifyContent: 'center',
//         padding: 20,
//         minHeight: 245,
//     },

//     qrImage: {
//         width: 220,
//         height: 220,
//     },

//     qrPlaceholder: {
//         width: 220,
//         height: 220,
//         backgroundColor: '#F1F5F9',
//         alignItems: 'center',
//         justifyContent: 'center',
//     },

//     placeholderText: {
//         color: '#64748B',
//         fontSize: 18,
//         fontWeight: 'bold',
//     },

//     details: {
//         paddingHorizontal: 24,
//         paddingBottom: 22,
//     },

//     label: {
//         color: '#64748B',
//         fontSize: 10,
//         fontWeight: 'bold',
//         letterSpacing: 1,
//     },

//     visitorName: {
//         color: '#173B68',
//         fontSize: 21,
//         fontWeight: 'bold',
//         marginTop: 6,
//     },

//     separator: {
//         height: 1,
//         backgroundColor: '#E2E8F0',
//         marginVertical: 17,
//     },

//     infoRow: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//     },

//     infoItem: {
//         flex: 1,
//     },

//     infoValue: {
//         color: '#1E293B',
//         fontSize: 15,
//         fontWeight: '600',
//         marginTop: 7,
//     },

//     footer: {
//         backgroundColor: '#F1F5F9',
//         padding: 16,
//         alignItems: 'center',
//     },

//     footerText: {
//         color: '#475569',
//         fontSize: 12,
//         textAlign: 'center',
//     },

//     footerBrand: {
//         color: '#173B68',
//         fontSize: 10,
//         fontWeight: 'bold',
//         marginTop: 8,
//         letterSpacing: 2,
//     },

//     shareButton: {
//         backgroundColor: '#173B68',
//         width: 340,
//         padding: 15,
//         borderRadius: 10,
//         alignItems: 'center',
//         marginTop: 20,
//     },

//     shareButtonText: {
//         color: '#FFFFFF',
//         fontSize: 15,
//         fontWeight: 'bold',
//     },

//     disabledButton: {
//         opacity: 0.6,
//     },

// });

// export default InviteShareCard;


import React, {
    useRef,
    useState,
    useImperativeHandle,
    forwardRef,
} from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    Pressable,
    Alert,
    ActivityIndicator,
} from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { captureRef } from 'react-native-view-shot';

const InviteShareCard = forwardRef(
    ({ inviteData, showButton = false, onSharingChange }, ref) => {
        const cardRef = useRef(null);
        const imageLoadRef = useRef(null);

        const [qrLocalUri, setQrLocalUri] = useState(null);
        const [isSharing, setIsSharing] = useState(false);

        const convite = inviteData || {};
        const visitorName = convite.name || 'Visitante';
        const visitorDate = convite.visitor_date || 'Não definida';
        const visitorTime = convite.visitor_time || 'Não definida';
        const remoteImageUrl = convite.qrcode_url;

        const updateSharingState = (value) => {
            setIsSharing(value);
            onSharingChange?.(value);
        };

        const waitForImageLoad = () => {
            return new Promise((resolve, reject) => {
                const timeout = setTimeout(() => {
                    imageLoadRef.current = null;
                    reject(new Error('Tempo limite ao carregar o QR Code.'));
                }, 15000);

                imageLoadRef.current = {
                    resolve: () => {
                        clearTimeout(timeout);
                        imageLoadRef.current = null;
                        resolve();
                    },
                    reject: (error) => {
                        clearTimeout(timeout);
                        imageLoadRef.current = null;
                        reject(error);
                    },
                };
            });
        };

        const handleImageLoad = () => {
            imageLoadRef.current?.resolve();
        };

        const handleImageError = () => {
            imageLoadRef.current?.reject(
                new Error('Não foi possível carregar o QR Code.')
            );
        };

        const handleShareImage = async () => {
            if (isSharing) return;

            try {
                updateSharingState(true);

                if (!remoteImageUrl) {
                    throw new Error('URL do QR Code não encontrada.');
                }

                const sharingAvailable = await Sharing.isAvailableAsync();
                if (!sharingAvailable) {
                    throw new Error(
                        'A partilha não está disponível neste dispositivo.'
                    );
                }

                const filename = `invite_qrcode_${Date.now()}.png`;
                const localFileUri = `${FileSystem.cacheDirectory}${filename}`;

                const downloadResult = await FileSystem.downloadAsync(
                    remoteImageUrl,
                    localFileUri
                );

                if (downloadResult.status !== 200) {
                    throw new Error('Falha ao descarregar o QR Code.');
                }

                const fileInfo = await FileSystem.getInfoAsync(
                    downloadResult.uri
                );

                if (!fileInfo.exists || !fileInfo.size) {
                    throw new Error('O QR Code não foi guardado corretamente.');
                }

                // Se a URI já for a mesma e já estiver carregada, não precisa bloquear à espera de novo onLoad
                const needsReload = qrLocalUri !== downloadResult.uri;
                const imageReady = needsReload ? waitForImageLoad() : Promise.resolve();

                setQrLocalUri(downloadResult.uri);
                await imageReady;

                await new Promise((resolve) => {
                    requestAnimationFrame(() => {
                        requestAnimationFrame(resolve);
                    });
                });

                const composedImageUri = await captureRef(cardRef, {
                    format: 'png',
                    quality: 1,
                    result: 'tmpfile',
                });

                if (!composedImageUri) {
                    throw new Error('Não foi possível gerar a imagem final.');
                }

                await Sharing.shareAsync(composedImageUri, {
                    dialogTitle: `Convite de ${visitorName}`,
                    mimeType: 'image/png',
                    UTI: 'public.png',
                });
            } catch (error) {
                console.error('Erro ao gerar/partilhar convite:', error);
                Alert.alert(
                    'Erro',
                    error?.message || 'Não foi possível partilhar o convite.'
                );
            } finally {
                updateSharingState(false);
            }
        };

        useImperativeHandle(ref, () => ({
            shareInviteCard: handleShareImage,
            isSharing,
        }));

        return (
            <View style={styles.container}>
                <View ref={cardRef} collapsable={false} style={styles.card}>
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>CONVITE DE ACESSO</Text>
                        <Text style={styles.headerSubtitle}>
                            AUTORIZAÇÃO DE VISITA
                        </Text>
                    </View>

                    <View style={styles.qrContainer}>
                        {/* {qrLocalUri ? (
                            <Image
                                source={{ uri: qrLocalUri }}
                                style={styles.qrImage}
                                resizeMode="contain"
                                onLoad={handleImageLoad}
                                onError={handleImageError}
                            />
                        ) : (
                            <View style={styles.qrPlaceholder}>
                                <Text style={styles.placeholderText}>
                                    QR CODE
                                </Text>
                            </View>
                        )} */}
                        {qrLocalUri ? (
                            <Image
                                source={{ uri: qrLocalUri }}
                                style={[styles.qrImage]}
                                resizeMode="contain"
                                onLoad={handleImageLoad}
                                onError={handleImageError}
                            />
                        ) : (
                            <View style={styles.qrPlaceholder}>
                                <Text style={styles.placeholderText}>
                                    QR CODE
                                </Text>
                            </View>
                        )}
                    </View>

                    <View style={styles.details}>
                        <Text style={styles.label}>VISITANTE</Text>
                        <Text style={styles.visitorName}>{visitorName}</Text>

                        <View style={styles.separator} />

                        <View style={styles.infoRow}>
                            <View style={styles.infoItem}>
                                <Text style={styles.label}>DATA DA VISITA</Text>
                                <Text style={styles.infoValue}>{visitorDate}</Text>
                            </View>

                            <View style={styles.infoItem}>
                                <Text style={styles.label}>HORA</Text>
                                <Text style={styles.infoValue}>{visitorTime}</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.footer}>
                        <Text style={styles.footerText}>
                            Apresente este QR Code na entrada.
                        </Text>
                        <Text style={styles.footerBrand}>CONVITE DIGITAL</Text>
                    </View>
                </View>

                {showButton ? (
                    <Pressable
                        style={[
                            styles.shareButton,
                            isSharing && styles.disabledButton,
                        ]}
                        onPress={handleShareImage}
                        disabled={isSharing}
                    >
                        {isSharing ? (
                            <ActivityIndicator color="#FFFFFF" />
                        ) : (
                            <Text style={styles.shareButtonText}>
                                Partilhar convite
                            </Text>
                        )}
                    </Pressable>
                ) : null}
            </View>
        );
    }
);

const styles = StyleSheet.create({
    container: {
        width: '100%',
        alignItems: 'center',
        paddingVertical: 15,
    },
    card: {
        width: 340,
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        elevation: 4,
    },
    header: {
        backgroundColor: '#173B68',
        paddingVertical: 24,
        alignItems: 'center',
    },
    headerTitle: {
        color: '#FFFFFF',
        fontSize: 21,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    headerSubtitle: {
        color: '#DCE8F5',
        fontSize: 10,
        marginTop: 5,
        letterSpacing: 2,
    },
    qrContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        minHeight: 245,
    },
    qrImage: {
        width: 220,
        height: 220,
    },
    qrBlackTint: {
        tintColor: '#000000',
    },
    qrPlaceholder: {
        width: 220,
        height: 220,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    placeholderText: {
        color: '#64748B',
        fontSize: 18,
        fontWeight: 'bold',
    },
    details: {
        paddingHorizontal: 24,
        paddingBottom: 22,
    },
    label: {
        color: '#64748B',
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    visitorName: {
        color: '#173B68',
        fontSize: 21,
        fontWeight: 'bold',
        marginTop: 6,
    },
    separator: {
        height: 1,
        backgroundColor: '#E2E8F0',
        marginVertical: 17,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    infoItem: {
        flex: 1,
    },
    infoValue: {
        color: '#1E293B',
        fontSize: 15,
        fontWeight: '600',
        marginTop: 7,
    },
    footer: {
        backgroundColor: '#F1F5F9',
        padding: 16,
        alignItems: 'center',
    },
    footerText: {
        color: '#475569',
        fontSize: 12,
        textAlign: 'center',
    },
    footerBrand: {
        color: '#173B68',
        fontSize: 10,
        fontWeight: 'bold',
        marginTop: 8,
        letterSpacing: 2,
    },
    shareButton: {
        backgroundColor: '#173B68',
        width: 340,
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 20,
    },
    shareButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: 'bold',
    },
    disabledButton: {
        opacity: 0.6,
    },
});

export default InviteShareCard;