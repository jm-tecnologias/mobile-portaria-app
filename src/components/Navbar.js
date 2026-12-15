import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Building2, KeyRound, IdCard, User } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import ResidentIDModal from '../pages/modal/residentIDModal';

const menuItems = [
  { label: 'Convites', icon: Building2, route: 'Convites' },
  { label: 'Início', icon: KeyRound, route: 'Início' },
  { label: 'Profile', icon: User, },
];


export default function Navbar({ activeMenu, loginData, packageData, }) {
  const navigation = useNavigation();
  const [idModalVisible, setIdModalVisible] = useState(false);

  const handlePress = (item) => {
    if (item.route) {
      navigation.navigate(item.route, { loginData });
    }
  };

  // =========================================================
  // MODALS
  // =========================================================
  const handleOpenID = () => {
    setIdModalVisible(true);
  };
  const handleCloseID = () => {
    setIdModalVisible(false);
  };


  return (
    <View style={styles.topNavbar}>
      {menuItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeMenu === item.label;
        return (
          <TouchableOpacity
            key={item.label}
            style={[styles.menuItem, isActive && styles.activeMenuItem]}
            onPress={() => handlePress(item)}
          >
            <Icon
              color={isActive ? '#1e3a8a' : '#94A3B8'}
              size={isActive ? 19 : 18}
              strokeWidth={isActive ? 2.5 : 2}
            />
            <Text style={[styles.menuItemText, isActive && styles.activeMenuItemText]} numberOfLines={1}>
              {item.label}
            </Text>
            {item.hasSub && <ChevronDown color="#FFFFFF" size={14} style={{ marginLeft: 'auto' }} />}
          </TouchableOpacity>
        );
      })

      }
      <TouchableOpacity
        style={[styles.menuItem]}
        onPress={handleOpenID}
        activeOpacity={0.7}
      >
        <IdCard
          size={19}
          color='#94A3B8'
          strokeWidth={1.8}
        />
        <Text style={[styles.menuItemText]}>
          ID
        </Text>
      </TouchableOpacity>
      
      <ResidentIDModal
        visible={idModalVisible}
        onClose={handleCloseID}
        resident={{
          name: packageData?.member?.name,
          surname: packageData?.member?.surname,
          doc_id: packageData?.member?.doc_id,
          phone: packageData?.member?.phone,
          email: packageData?.member?.email,
          building_name: packageData?.building?.name,
          apartment: packageData?.apartment?.number,
          profile_pic_url: packageData?.member?.profile_pic_url,
        }}
        imageUri={packageData?.member?.qrcode_url}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  topNavbar: {
    height: 50,
    backgroundColor: '#ffffff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },

  menuItem: {
    flexDirection: 'column',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderRadius: 8,
    gap: 5,
  },
  activeMenuItem: {
    color: '#1e3a8a',
    fontWeight: '700',
  },
  menuItemText: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '500',
    flex: 1,
  },
  activeMenuItemText: {
    color: '#1e3a8a',
    fontWeight: '700',
    fontSize: 13,
  },
});