import React, { useState, useEffect } from 'react';

import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  Image,
  TouchableWithoutFeedback,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';

import {
  X,
  User,
  Camera,
  Check,
} from 'lucide-react-native';


import * as ImagePicker from 'expo-image-picker';
import API_CONFIG from '../../config/api.config';


// ==============================================================================
// 1. MODAL EDITAR MORADOR
// ==============================================================================

export default function EditProfileModal({
  visible,
  profile,
  onClose,
  onSave,
}) {

  if (!profile) {
    return null
  }

  const [docId, setDocId] = useState('');
  const [nome, setNome] = useState('');
  const [apelido, setApelido] = useState('');
  const [phone, setTelefone] = useState('');
  const [email, setEmail] = useState('');

  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [profile_pic_url, setUrlPhoto] = useState('');

  useEffect(() => {
    if (profile) {
      setTelefone(profile.phone ?? '')
      setEmail(profile.email ?? '')
      setUrlPhoto(profile.profile_pic_url ?? '')
    }
  }, [profile, visible])


  const handleSave = () => {
    if (uploadingPhoto) {
      Alert.alert(
        'Aguarda',
        'Espera que o upload da fotografia termine.'
      );
      return;
    }

    const residentProfileData = {
      phone,
      email,
      profile_pic_url,
    };

    if (onSave) {
      onSave(residentProfileData);
    }
    onClose()
  };


  const handleChangePhoto = async () => {
    try {
      // 1. Abrir a galeria
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (result.canceled || !result.assets?.length) {
        console.log('Selecção de imagem cancelada.');
        return;
      }

      const asset = result.assets[0];

      // 2. Identificar o formato
      const mimeType =
        asset.mimeType ||
        (asset.fileName?.toLowerCase().endsWith('.png')
          ? 'image/png'
          : 'image/jpeg');

      if (!['image/jpeg', 'image/png'].includes(mimeType)) {
        Alert.alert('Formato inválido', 'Selecciona JPG ou PNG.');
        return;
      }

      if (asset.fileSize && asset.fileSize > 12 * 1024 * 1024) {
        Alert.alert(
          'Imagem demasiado grande',
          'A imagem não pode exceder 12 MB.'
        );
        return;
      }

      // 3. Preparar o multipart/form-data
      const formData = new FormData();

      if (Platform.OS === 'web') {
        // Expo Web: converter a URI blob num ficheiro real
        const imageResponse = await fetch(asset.uri);
        const imageBlob = await imageResponse.blob();

        const fileName =
          asset.fileName ||
          `profile_${Date.now()}.${mimeType === 'image/png' ? 'png' : 'jpg'
          }`;

        const imageFile = new File(
          [imageBlob],
          fileName,
          { type: mimeType }
        );

        formData.append('file', imageFile);
      } else {
        // Android/iOS
        formData.append('file', {
          uri: asset.uri,
          name:
            asset.fileName ||
            `profile_${Date.now()}.${mimeType === 'image/png' ? 'png' : 'jpg'
            }`,
          type: mimeType,
        });
      }


      setUploadingPhoto(true);

      // console.log('A enviar imagem...');
      // console.log('URI:', asset.uri);
      // console.log('Nome:', asset.fileName);
      // console.log('MIME:', mimeType);
      // console.log('Tamanho:', asset.fileSize);

      // 4. Fazer apenas um pedido à API
      const response = await fetch(
        `${API_CONFIG.BASE_URL}/client/member/images/upload`,
        {
          method: 'POST',
          headers: {
            Accept: 'application/json',
          },
          body: formData,
        }
      );


      // 5. Ler e registar a resposta
      const responseText = await response.text();

      // console.log('Status HTTP:', response.status);
      // Aqui tenho a resposta da API com os dados necessarios
      // console.log('Resposta FastAPI:', responseText);

      let data;

      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error(
          `A API devolveu uma resposta inválida. HTTP ${response.status}.`
        );
      }

      if (!response.ok) {
        const detail =
          typeof data.detail === 'string'
            ? data.detail
            : JSON.stringify(data.detail || data);

        throw new Error(detail);
      }

      // 6. Obter a URL devolvida pelo FastAPI
      const imageUrl = data.absolute_url ? data.absolute_url : data.url.startsWith('http') ? data.url :  `${API_CONFIG.BASE_URL}${data.url}`;


      // A URL que deve ser definida aqui nao é a absoluta nao
      setUrlPhoto(data.url);

      // console.log('URL da imagem:', data.url);

      Alert.alert(
        'Sucesso',
        'Fotografia carregada. Guarda as alterações para actualizar o perfil.'
      );

    } catch (error) {
      console.error('Erro no upload:', error);

      Alert.alert(
        'Erro no upload',
        error.message || 'Não foi possível enviar a fotografia.'
      );
    } finally {
      setUploadingPhoto(false);
    }
  };




  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}
    >

      <TouchableWithoutFeedback onPress={onClose}>

        <View style={styles.modalOverlay}>

          <TouchableWithoutFeedback>

            <View style={styles.bottomSheetContainer}>

              {/* Grabber */}
              <View style={styles.grabber} />


              {/* Header */}
              <View style={styles.modalHeader}>

                <View>

                  <Text style={styles.modalTitle}>
                    Editar Anfitrião
                  </Text>

                  <Text style={styles.modalSubtitle}>
                    Atualize os seus dados pessoais de perfil
                  </Text>

                </View>


                <TouchableOpacity
                  style={styles.closeIconButton}
                  onPress={onClose}
                  activeOpacity={0.7}
                >

                  <X
                    size={16}
                    color="#64748b"
                  />

                </TouchableOpacity>

              </View>


              {/* FOTO DE PERFIL */}
              <View style={styles.photoUploadRow}>
                <View style={styles.photoContainer}>
                  {profile.profile_pic_url ? (
                    <Image
                      source={{ uri: profile.profile_pic_url ? profile.profile_pic_url.startsWith('http') ? profile.profile_pic_url : API_CONFIG.BASE_URL+profile.profile_pic_url : ''}}
                      style={styles.photoImage}
                    />
                  ) : (
                    <User size={64} color="#64748b" />
                  )}

                  <View style={styles.cameraIconBadge}>
                    <Camera size={10} color="#ffffff" />
                  </View>
                </View>

                <View style={styles.photoDetails}>
                  <Text style={styles.photoLabel}>
                    Foto de perfil
                  </Text>

                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={handleChangePhoto}
                    disabled={uploadingPhoto}
                  >
                    {uploadingPhoto ? (
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <ActivityIndicator size="small" color="#2563eb" />
                        <Text style={styles.changePhotoText}>
                          {' '}A enviar fotografia...
                        </Text>
                      </View>
                    ) : (
                      <Text style={styles.changePhotoText}>
                        Alterar fotografia
                      </Text>
                    )}
                  </TouchableOpacity>

                  <Text style={styles.photoHint}>
                    JPG ou PNG até 12 MB
                  </Text>
                </View>
              </View>



              {/* FORMULÁRIO */}
              <View style={styles.fieldsContainer}>

                {/* Documento */}
                <View style={styles.fieldGroup}>

                  <Text style={styles.fieldLabel}>
                    DOC.-ID (IDENTIFICAÇÃO)
                  </Text>

                  <TextInput style={styles.textInput}
                    value={profile.doc_id}
                  />
                </View>


                {/* Nome + Apelido */}
                <View style={styles.twoColumnRow}>

                  <View
                    style={[
                      styles.fieldGroup,
                      { flex: 1 },
                    ]}
                  >

                    <Text style={styles.fieldLabel}>
                      NOME
                    </Text>

                    <TextInput style={styles.textInput}
                      value={profile.name}
                    />

                  </View>


                  <View
                    style={[
                      styles.fieldGroup,
                      { flex: 1 },
                    ]}
                  >

                    <Text style={styles.fieldLabel}>
                      APELIDO
                    </Text>

                    <TextInput style={styles.textInput}
                      value={profile.surname}
                    />

                  </View>

                </View>


                {/* Telefone */}
                <View style={styles.fieldGroup}>

                  <Text style={styles.fieldLabel}>
                    TELEFONE
                  </Text>

                  <TextInput
                    style={styles.textInput}
                    value={phone}
                    onChangeText={setTelefone}
                    keyboardType="phone-pad"
                    placeholder="Telefone"
                    returnKeyType="next"
                  />

                </View>


                {/* Email */}
                <View style={styles.fieldGroup}>

                  <Text style={styles.fieldLabel}>
                    E-MAIL
                  </Text>

                  <TextInput
                    style={styles.textInput}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    placeholder="E-mail"
                    returnKeyType="next"
                  />

                </View>

              </View>


              {/* AÇÕES */}
              <View style={styles.actionGroup}>

                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={handleSave}
                  activeOpacity={0.85}
                >

                  <Check
                    size={16}
                    color="#ffffff"
                    style={{ marginRight: 6 }}
                  />

                  <Text style={styles.saveButtonText}>
                    Guardar Alterações
                  </Text>

                </TouchableOpacity>


                <TouchableOpacity
                  style={styles.cancelTextButton}
                  onPress={onClose}
                  activeOpacity={0.7}
                >

                  <Text style={styles.cancelTextButtonText}>
                    Cancelar
                  </Text>

                </TouchableOpacity>

              </View>

            </View>

          </TouchableWithoutFeedback>

        </View>

      </TouchableWithoutFeedback>

    </Modal>
  );
};


// ==============================================================================
// ESTILOS
// ==============================================================================

const styles = StyleSheet.create({

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'flex-end',
  },


  bottomSheetContainer: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 28,
  },


  grabber: {
    width: 38,
    height: 4,
    backgroundColor: '#cbd5e1',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 14,
  },


  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 14,
  },


  modalTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },


  modalSubtitle: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 2,
  },


  closeIconButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
  },


  photoUploadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 10,
    padding: 10,
    marginBottom: 14,
    gap: 12,
  },


  photoContainer: {
    position: 'relative',
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'visible',
  },


  photoImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },


  cameraIconBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#1e3a8a',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#ffffff',
  },


  photoDetails: {
    gap: 1,
  },


  photoLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1e293b',
  },


  changePhotoText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1e3a8a',
  },


  photoHint: {
    fontSize: 9,
    color: '#94a3b8',
  },


  fieldsContainer: {
    gap: 10,
    marginBottom: 18,
  },


  fieldGroup: {
    gap: 3,
  },


  fieldLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#475569',
  },


  textInput: {
    height: 38,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 6,
    paddingHorizontal: 10,
    fontSize: 12,
    color: '#0f172a',
  },


  twoColumnRow: {
    flexDirection: 'row',
    gap: 8,
  },


  actionGroup: {
    gap: 8,
  },


  saveButton: {
    height: 42,
    backgroundColor: '#1e3a8a',
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },


  saveButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#ffffff',
  },


  cancelTextButton: {
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },


  cancelTextButtonText: {
    fontSize: 12,
    color: '#64748b',
  },


  // ============================================================================
  // MODAL CANCELAR CONVITE
  // ============================================================================

  cancelDialogContainer: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    marginBottom: 'auto',
    marginTop: 'auto',
    borderRadius: 16,
    padding: 20,

    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,

    elevation: 6,
  },


  cancelHeader: {
    alignItems: 'center',
    marginBottom: 16,
  },


  warningIconBubble: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fee2e2',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },


  cancelTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#0f172a',
  },


  cancelSubtitle: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
    marginTop: 3,
  },


  visitorSummaryBox: {
    backgroundColor: '#f8fafc',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },


  visitorSummaryName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0f172a',
  },


  visitorSummaryMeta: {
    fontSize: 11,
    color: '#64748b',
    marginTop: 2,
  },


  alertNoticeBox: {
    backgroundColor: '#fef2f2',
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#fecaca',
  },


  alertNoticeText: {
    fontSize: 11,
    color: '#991b1b',
    lineHeight: 15,
    textAlign: 'center',
  },


  cancelActions: {
    gap: 8,
  },


  confirmCancelButton: {
    height: 42,
    backgroundColor: '#dc2626',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },


  confirmCancelButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#ffffff',
  },


  dismissButton: {
    height: 38,
    backgroundColor: '#f1f5f9',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },


  dismissButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },

});