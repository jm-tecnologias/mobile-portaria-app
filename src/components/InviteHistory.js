
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

const MAX_VISIBLE_ITEMS = 6;
const ITEM_HEIGHT = 43;

export default function InviteHistory({
  visitors = [],
  renderStatusBadge,
}) {
  const isScrollable = visitors.length > MAX_VISIBLE_ITEMS;

  const renderInvite = ({ item, index }) => {
    const isLastItem = index === visitors.length - 1;

    return (
      <View
        style={[
          styles.historyItemRow,
          !isLastItem && styles.historyItemBorder,
        ]}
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
      </View>
    );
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

      <FlatList
        data={visitors}
        renderItem={renderInvite}
        keyExtractor={(item) => String(item.id)}
        scrollEnabled={isScrollable}
        nestedScrollEnabled={true}
        showsVerticalScrollIndicator={isScrollable}
        style={[
          styles.historyList,
          isScrollable && styles.historyListScrollable,
        ]}
        getItemLayout={(_, index) => ({
          length: ITEM_HEIGHT,
          offset: ITEM_HEIGHT * index,
          index,
        })}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Ainda não existem convites registados.
            </Text>
          </View>
        }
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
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
});
