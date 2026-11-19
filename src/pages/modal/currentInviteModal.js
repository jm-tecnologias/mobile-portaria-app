
// import React from 'react';
// import {
//     StyleSheet,
//     Text,
//     View,
//     TouchableOpacity,
//     Modal,
//     Share,
//     Alert,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { X, Link, ImageIcon, XCircle } from 'lucide-react-native';

// import * as FileSystem from 'expo-file-system/legacy';
// import * as Sharing from 'expo-sharing';
// import InviteShareCard from '../../components/InviteShareCard';

// export default function CurrentInviteModal({
//     visible,
//     onClose,
//     onSave,
//     inviteData,
// }) {
//     // console.log(inviteData?.convite)
//     // Função para partilhar o texto/link do convite via WhatsApp, SMS, E-mail, etc.
//     const handleShareLink = async () => {
//         try {
//             const messageText =
//                 `Olá ${inviteData?.name || 'Visitante'},\n\n` +
//                 `O seu convite para o condomínio está agendado para:\n` +
//                 `📅 Data: ${inviteData?.visitor_date}\n` +
//                 `⏰ Hora: ${inviteData?.visitor_time}\n` +
//                 `${inviteData?.description ? `📝 Nota: ${inviteData?.description}\n\n` : '\n'}` +
//                 `Apresente este convite na portaria.\n` +
//                 `${inviteData?.qrcode_url}`;

//             const result = await Share.share({
//                 message: messageText,
//                 title: 'Convite de Acesso - Condomínio',
//             });
//         } catch (error) {
//             Alert.alert('Erro', 'Não foi possível partilhar o convite.');
//             console.error('Erro ao partilhar:', error);
//         }
//     };

//     // Função para partilhar imagem ou QR Code (requer URL da imagem gerada)
//     const handleShareImage = async () => {
//         try {
//             const remoteImageUrl = inviteData?.qrcode_url;

//             const visitorName = inviteData?.name || 'Visitante';
//             const visitorDate = inviteData?.visitor_date || '';
//             const visitorTime = inviteData?.visitor_time || '';

//             if (!remoteImageUrl) {
//                 throw new Error('URL do QR Code não encontrada.');
//             }

//             if (!(await Sharing.isAvailableAsync())) {
//                 throw new Error('A partilha não está disponível neste dispositivo.');
//             }

//             // Criar nome único para o ficheiro
//             const filename = `qrcode_${Date.now()}.png`;

//             const localFileUri = `${FileSystem.cacheDirectory}${filename}`;

//             // Descarregar imagem
//             const downloadResult = await FileSystem.downloadAsync(
//                 remoteImageUrl,
//                 localFileUri
//             );

//             if (downloadResult.status !== 200) {
//                 throw new Error('Falha ao descarregar o QR Code.');
//             }

//             // Verificar existência
//             const fileInfo = await FileSystem.getInfoAsync(downloadResult.uri);

//             if (!fileInfo.exists) {
//                 throw new Error('O ficheiro não foi encontrado.');
//             }

//             // Partilhar imagem
//             await Sharing.shareAsync(downloadResult.uri, {
//                 dialogTitle: `Convite de ${visitorName}`,
//                 mimeType: 'image/png',
//                 UTI: 'public.png',
//             });

//         } catch (error) {
//             console.error('Erro ao partilhar:', error);

//             Alert.alert(
//                 'Erro',
//                 error.message || 'Não foi possível partilhar o convite.'
//             );
//         }
//     };

//     const handleSave = () => {
//         if (onSave) {
//             onSave(inviteData);
//         }
//         onClose();
//     };

//     /*
//      * Renderiza o estado do convite
//      */
//     const renderStatusBadge = (status) => {
//         switch (status) {
//             case 'Esperando Check-In':
//                 return (
//                     <View style={[styles.statusBadge, { backgroundColor: '#eff6ff' }]}>
//                         <Text style={[styles.statusText, { color: '#2563eb' }]}>
//                             ● {status}
//                         </Text>
//                     </View>
//                 );

//             case 'Esperando Check-Out':
//                 return (
//                     <View style={[styles.statusBadge, { backgroundColor: '#fef3c7' }]}>
//                         <Text style={[styles.statusText, { color: '#d97706' }]}>
//                             {status}
//                         </Text>
//                     </View>
//                 );

//             case 'Visita Concluída':
//                 return (
//                     <View style={[styles.statusBadge, { backgroundColor: '#dcfce7' }]}>
//                         <Text style={[styles.statusText, { color: '#16a34a' }]}>
//                             {status}
//                         </Text>
//                     </View>
//                 );

//             case 'Convite Expirado':
//                 return (
//                     <View style={[styles.statusBadge, { backgroundColor: '#f1f5f9' }]}>
//                         <Text style={[styles.statusText, { color: '#64748b' }]}>
//                             {status}
//                         </Text>
//                     </View>
//                 );

//             case 'Convite Cancelado':
//                 return (
//                     <View style={[styles.statusBadge, { backgroundColor: '#fee2e2' }]}>
//                         <Text style={[styles.statusText, { color: '#ef4444' }]}>
//                             {status}
//                         </Text>
//                     </View>
//                 );

//             default:
//                 return null;
//         }
//     };

//     return (
//         <Modal
//             visible={visible}
//             transparent={true}
//             animationType="fade"
//             onRequestClose={onClose}
//         >
//             <InviteShareCard inviteData={inviteData} />
//             <View style={styles.modalOverlay}>
//                 <View style={styles.card}>
//                     {/* Cabeçalho com Título, Badge de Status e Botão Fechar (X) */}
//                     <View style={styles.cardHeaderRow}>
//                         <View style={styles.headerLeftContainer}>
//                             <Text style={styles.cardSectionTitle}>
//                                 Convite Atual
//                             </Text>
//                             {renderStatusBadge(inviteData?.status)}
//                         </View>

//                         <TouchableOpacity
//                             onPress={onClose}
//                             style={styles.closeButton}
//                             activeOpacity={0.7}
//                         >
//                             <X size={18} color="#64748b" />
//                         </TouchableOpacity>
//                     </View>

//                     <View style={styles.currentInviteInfo}>
//                         <Text style={styles.currentVisitorName}>
//                             {inviteData?.name}
//                         </Text>

//                         <Text style={styles.currentVisitorMeta}>
//                             Data/Hora: {inviteData?.visitor_date} / {inviteData?.visitor_time}
//                         </Text>

//                         {inviteData?.description ? (
//                             <Text style={styles.currentVisitorMeta}>
//                                 * {inviteData?.description}
//                             </Text>
//                         ) : null}
//                     </View>

//                     {/* Botões de Ação */}
//                     <View style={styles.twoColumnRow}>
//                         {/* Partilhar Link / Texto */}
//                         <TouchableOpacity
//                             style={styles.secondaryButton}
//                             onPress={handleShareLink}
//                             activeOpacity={0.75}
//                         >
//                             <Link size={13} color="#1e3a8a" />
//                             <Text style={styles.secondaryButtonText}>
//                                 Partilhar Link
//                             </Text>
//                         </TouchableOpacity>

//                         {/* Partilhar Imagem / QR Code */}
//                         <TouchableOpacity
//                             style={styles.secondaryButton}
//                             onPress={handleShareImage}
//                             activeOpacity={0.75}
//                         >
//                             <ImageIcon size={13} color="#1e3a8a" />
//                             <Text style={styles.secondaryButtonText}>
//                                 Partilhar Imagem
//                             </Text>
//                         </TouchableOpacity>
//                     </View>

//                     {/* Cancelar */}
//                     <TouchableOpacity
//                         style={styles.cancelLinkButton}
//                         activeOpacity={0.7}
//                         onPress={handleSave}
//                     >
//                         <XCircle size={13} color="#dc2626" />
//                         <Text style={styles.cancelLinkText}>
//                             Cancelar Convite
//                         </Text>
//                     </TouchableOpacity>
//                 </View>
//             </View>
//         </Modal>
//     );
// }

// /* =========================================
//    STYLES
//    ========================================= */

// const styles = StyleSheet.create({
//     modalOverlay: {
//         flex: 1,
//         backgroundColor: 'rgba(0, 0, 0, 0.5)',
//         justifyContent: 'center',
//         alignItems: 'center',
//         padding: 20,
//     },

//     card: {
//         width: '100%',
//         backgroundColor: '#ffffff',
//         borderRadius: 12,
//         borderWidth: 1,
//         borderColor: '#e2e8f0',
//         padding: 14,
//         shadowColor: '#000',
//         shadowOffset: { width: 0, height: 2 },
//         shadowOpacity: 0.25,
//         shadowRadius: 4,
//         elevation: 5,
//     },

//     cardHeaderRow: {
//         flexDirection: 'row',
//         justifyContent: 'space-between',
//         alignItems: 'center',
//         marginBottom: 10,
//     },

//     headerLeftContainer: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         gap: 8,
//         flex: 1,
//     },

//     cardSectionTitle: {
//         fontSize: 13,
//         fontWeight: '700',
//         color: '#1e293b',
//     },

//     closeButton: {
//         padding: 4,
//     },

//     twoColumnRow: {
//         flexDirection: 'row',
//         gap: 8,
//     },

//     currentInviteInfo: {
//         marginBottom: 12,
//     },

//     currentVisitorName: {
//         fontSize: 14,
//         fontWeight: '700',
//         color: '#0f172a',
//     },

//     currentVisitorMeta: {
//         fontSize: 11,
//         color: '#64748b',
//         marginTop: 2,
//     },

//     secondaryButton: {
//         flex: 1,
//         height: 36,
//         backgroundColor: '#f1f5f9',
//         borderRadius: 6,
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'center',
//         gap: 6,
//     },

//     secondaryButtonText: {
//         fontSize: 11,
//         fontWeight: '700',
//         color: '#1e3a8a',
//     },

//     cancelLinkButton: {
//         flexDirection: 'row',
//         alignItems: 'center',
//         justifyContent: 'center',
//         gap: 5,
//         marginTop: 10,
//         paddingVertical: 4,
//     },

//     cancelLinkText: {
//         fontSize: 11,
//         fontWeight: '700',
//         color: '#dc2626',
//     },

//     statusBadge: {
//         paddingHorizontal: 8,
//         paddingVertical: 3,
//         borderRadius: 10,
//     },

//     statusText: {
//         fontSize: 10,
//         fontWeight: '700',
//     },
// });

import React, { useRef, useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Modal,
    Share,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { X, Link, ImageIcon, XCircle } from 'lucide-react-native';
import InviteShareCard from '../../components/InviteShareCard';

export default function CurrentInviteModal({
    visible,
    onClose,
    onSave,
    inviteData,
}) {
    const shareCardRef = useRef(null);
    const [isSharingCard, setIsSharingCard] = useState(false);

    const handleShareLink = async () => {
        try {
            const messageText =
                `Olá ${inviteData?.name || 'Visitante'},\n\n` +
                `O seu convite para o condomínio está agendado para:\n` +
                `📅 Data: ${inviteData?.visitor_date || 'A confirmar'}\n` +
                `⏰ Hora: ${inviteData?.visitor_time || 'A confirmar'}\n` +
                `${inviteData?.description ? `📝 Nota: ${inviteData?.description}\n\n` : '\n'}` +
                `Apresente este convite na portaria.\n` +
                `${inviteData?.qrcode_url || ''}`;

            await Share.share({
                message: messageText,
                title: 'Convite de Acesso - Condomínio',
            });
        } catch (error) {
            Alert.alert('Erro', 'Não foi possível partilhar o convite.');
            console.error('Erro ao partilhar:', error);
        }
    };

    const handleShareImage = async () => {
        await shareCardRef.current?.shareInviteCard();
    };

    const handleSave = () => {
        if (onSave) {
            onSave(inviteData);
        }
        onClose();
    };

    const renderStatusBadge = (status) => {
        switch (status) {
            case 'Esperando Check-In':
                return (
                    <View style={[styles.statusBadge, { backgroundColor: '#eff6ff' }]}>
                        <Text style={[styles.statusText, { color: '#2563eb' }]}>
                            ● {status}
                        </Text>
                    </View>
                );
            case 'Esperando Check-Out':
                return (
                    <View style={[styles.statusBadge, { backgroundColor: '#fef3c7' }]}>
                        <Text style={[styles.statusText, { color: '#d97706' }]}>
                            {status}
                        </Text>
                    </View>
                );
            case 'Visita Concluída':
                return (
                    <View style={[styles.statusBadge, { backgroundColor: '#dcfce7' }]}>
                        <Text style={[styles.statusText, { color: '#16a34a' }]}>
                            {status}
                        </Text>
                    </View>
                );
            case 'Convite Expirado':
                return (
                    <View style={[styles.statusBadge, { backgroundColor: '#f1f5f9' }]}>
                        <Text style={[styles.statusText, { color: '#64748b' }]}>
                            {status}
                        </Text>
                    </View>
                );
            case 'Convite Cancelado':
                return (
                    <View style={[styles.statusBadge, { backgroundColor: '#fee2e2' }]}>
                        <Text style={[styles.statusText, { color: '#ef4444' }]}>
                            {status}
                        </Text>
                    </View>
                );
            default:
                return null;
        }
    };

    return (
        <Modal
            visible={visible}
            transparent={true}
            animationType="fade"
            onRequestClose={onClose}
        >
            {/* Cartão fora da tela para captura em PNG */}
            <View style={styles.offscreenContainer} pointerEvents="none">
                <InviteShareCard
                    ref={shareCardRef}
                    inviteData={inviteData}
                    showButton={false}
                    onSharingChange={setIsSharingCard}
                />
            </View>

            <View style={styles.modalOverlay}>
                <View style={styles.card}>
                    <View style={styles.cardHeaderRow}>
                        <View style={styles.headerLeftContainer}>
                            <Text style={styles.cardSectionTitle}>
                                Convite Atual
                            </Text>
                            {renderStatusBadge(inviteData?.status)}
                        </View>

                        <TouchableOpacity
                            onPress={onClose}
                            style={styles.closeButton}
                            activeOpacity={0.7}
                        >
                            <X size={18} color="#64748b" />
                        </TouchableOpacity>
                    </View>

                    <View style={styles.currentInviteInfo}>
                        <Text style={styles.currentVisitorName}>
                            {inviteData?.name}
                        </Text>

                        <Text style={styles.currentVisitorMeta}>
                            Data/Hora: {inviteData?.visitor_date} / {inviteData?.visitor_time}
                        </Text>

                        {inviteData?.description ? (
                            <Text style={styles.currentVisitorMeta}>
                                - {inviteData?.description}
                            </Text>
                        ) : null}
                    </View>

                    <View style={styles.twoColumnRow}>
                        <TouchableOpacity
                            style={styles.secondaryButton}
                            onPress={handleShareLink}
                            activeOpacity={0.75}
                            disabled={isSharingCard}
                        >
                            <Link size={13} color="#1e3a8a" />
                            <Text style={styles.secondaryButtonText}>
                                Partilhar Link
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[
                                styles.secondaryButton,
                                isSharingCard && styles.disabledButton,
                            ]}
                            onPress={handleShareImage}
                            activeOpacity={0.75}
                            disabled={isSharingCard}
                        >
                            {isSharingCard ? (
                                <ActivityIndicator size="small" color="#1e3a8a" />
                            ) : (
                                <ImageIcon size={13} color="#1e3a8a" />
                            )}
                            <Text style={styles.secondaryButtonText}>
                                {isSharingCard ? 'A gerar...' : 'Partilhar Imagem'}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    <TouchableOpacity
                        style={styles.cancelLinkButton}
                        activeOpacity={0.7}
                        onPress={handleSave}
                        disabled={isSharingCard}
                    >
                        <XCircle size={13} color="#dc2626" />
                        <Text style={styles.cancelLinkText}>
                            Cancelar Convite
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    offscreenContainer: {
        position: 'absolute',
        left: -9999,
        top: 0,
        opacity: 0,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    card: {
        width: '100%',
        backgroundColor: '#ffffff',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#e2e8f0',
        padding: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    cardHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    headerLeftContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        flex: 1,
    },
    cardSectionTitle: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1e293b',
    },
    closeButton: {
        padding: 4,
    },
    twoColumnRow: {
        flexDirection: 'row',
        gap: 8,
    },
    currentInviteInfo: {
        marginBottom: 12,
    },
    currentVisitorName: {
        fontSize: 14,
        fontWeight: '700',
        color: '#0f172a',
    },
    currentVisitorMeta: {
        fontSize: 11,
        color: '#64748b',
        marginTop: 2,
    },
    secondaryButton: {
        flex: 1,
        height: 36,
        backgroundColor: '#f1f5f9',
        borderRadius: 6,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
    },
    disabledButton: {
        opacity: 0.6,
    },
    secondaryButtonText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#1e3a8a',
    },
    cancelLinkButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5,
        marginTop: 10,
        paddingVertical: 4,
    },
    cancelLinkText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#dc2626',
    },
    statusBadge: {
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 10,
    },
    statusText: {
        fontSize: 10,
        fontWeight: '700',
    },
});