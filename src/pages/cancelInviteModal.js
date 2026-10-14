import React, { useState } from 'react';

import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';

import {
  AlertTriangle,
} from 'lucide-react-native';




// ==============================================================================
// 2. MODAL CANCELAR CONVITE
// ==============================================================================

const CancelInviteModal = ({
  visible,
  visitorName = 'Carlos Manuel Tembe',
  dateTime = 'Hoje, 19:30 · 09/12/2026',
  onClose,
  onConfirmCancel,
}) => {


  const handleConfirmCancel = () => {

    if (onConfirmCancel) {
      onConfirmCancel();
    }

  };


  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >

      <TouchableWithoutFeedback onPress={onClose}>

        <View style={styles.modalOverlay}>

          <TouchableWithoutFeedback>

            <View style={styles.cancelDialogContainer}>

              {/* HEADER */}
              <View style={styles.cancelHeader}>

                <View style={styles.warningIconBubble}>

                  <AlertTriangle
                    size={24}
                    color="#dc2626"
                  />

                </View>


                <Text style={styles.cancelTitle}>
                  Cancelar Convite?
                </Text>


                <Text style={styles.cancelSubtitle}>
                  Tem a certeza de que deseja revogar este convite?
                </Text>

              </View>


              {/* VISITANTE */}
              <View style={styles.visitorSummaryBox}>

                <Text style={styles.visitorSummaryName}>
                  {visitorName}
                </Text>

                <Text style={styles.visitorSummaryMeta}>
                  {dateTime}
                </Text>

              </View>


              {/* AVISO */}
              <View style={styles.alertNoticeBox}>

                <Text style={styles.alertNoticeText}>
                  Ao cancelar, o link e o código de acesso
                  partilhados deixarão de ser válidos na portaria.
                </Text>

              </View>


              {/* AÇÕES */}
              <View style={styles.cancelActions}>

                <TouchableOpacity
                  style={styles.confirmCancelButton}
                  onPress={handleConfirmCancel}
                  activeOpacity={0.85}
                >

                  <Text style={styles.confirmCancelButtonText}>
                    Confirmar Cancelamento
                  </Text>

                </TouchableOpacity>


                <TouchableOpacity
                  style={styles.dismissButton}
                  onPress={onClose}
                  activeOpacity={0.8}
                >

                  <Text style={styles.dismissButtonText}>
                    Voltar / Manter Convite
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


// ============================================================================
// MODAL CANCELAR CONVITE
// ============================================================================

const styles = StyleSheet.create({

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


// ==============================================================================
// EXPORTS
// ==============================================================================

export {
  CancelInviteModal,
};

export default CancelInviteModal;
