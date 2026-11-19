import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import CurrentInviteModal from '../pages/modal/currentInviteModal';
import { cancelInvite } from '../service/_invite-events';

const MAX_VISIBLE_ITEMS = 6;
const ITEM_HEIGHT = 43;

export default function InviteHistory({
  loginData,
  visitors = [],
  renderStatusBadge,
}) {
  const isScrollable = visitors.length > MAX_VISIBLE_ITEMS;
  const [isVisitorModalVisible, setIsVisitorModalVisible] = useState(false);
  const [selectedVisitor, setSelectedVisitor] = useState(null);

  const handleConviteForUpdate = (convite) => {
    setSelectedVisitor(convite);
    setIsVisitorModalVisible(true);
  };

  const handleSave = async (inviteData) => {
    
    try {
      // Funcao para cancelar convite aqui
      await cancelInvite(loginData, inviteData)

      setSelectedVisitor(null);
      setIsVisitorModalVisible(false);
    } catch (error) {
      console.error('Erro ao guardar cliente: ', error);
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.historyTitle}>
          HISTÓRICO DE CONVITES
        </Text>

        <Text style={styles.historyCount}>
          {visitors.length} convites
        </Text>
      </View>

      {visitors.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            Ainda não existem convites registados.
          </Text>
        </View>
      ) : (
        <ScrollView
          style={[
            styles.historyList,
            isScrollable && styles.historyListScrollable,
          ]}
          showsVerticalScrollIndicator={isScrollable}
          nestedScrollEnabled={true}
        >
          {visitors.map((item, index) => {
            const isLastItem = index === visitors.length - 1;

            return (
              <View
                key={String(item.id ?? index)}
                style={[
                  styles.historyItemRow,
                  !isLastItem && styles.historyItemBorder,
                ]}
              >
                <TouchableOpacity
                  style={styles.touchableButton}
                  onPress={() => handleConviteForUpdate(item)}
                  activeOpacity={0.7}
                >
                  <View style={styles.historyItemLeft}>
                    <Text style={styles.historyVisitorName}>
                      {item.name}
                    </Text>

                    <Text style={styles.historyDate}>
                      {item.visitor_date} / {item.visitor_time}
                    </Text>
                  </View>

                  {renderStatusBadge(item.status)}
                </TouchableOpacity>
              </View>
            );
          })}
        </ScrollView>
      )}

      <CurrentInviteModal
        visible={isVisitorModalVisible}
        inviteData={selectedVisitor}
        onClose={() => {
          setSelectedVisitor(null);
          setIsVisitorModalVisible(false);
        }}
        onSave={handleSave}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 14,
  },

  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  historyTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1e293b',
    letterSpacing: 0.3,
  },

  historyCount: {
    fontSize: 10,
    color: '#64748b',
  },

  historyList: {
    flexGrow: 0,
  },

  historyListScrollable: {
    height: MAX_VISIBLE_ITEMS * ITEM_HEIGHT,
  },

  historyItemRow: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
  },

  historyItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },

  historyItemLeft: {
    flex: 1,
  },

  historyVisitorName: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0f172a',
  },

  historyDate: {
    fontSize: 10,
    color: '#64748b',
    marginTop: 1,
  },

  emptyContainer: {
    paddingVertical: 16,
    alignItems: 'center',
  },

  emptyText: {
    fontSize: 12,
    color: '#64748b',
    textAlign: 'center',
  },

  touchableButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});