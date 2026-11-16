import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity} from 'react-native';
import { Building2, KeyRound, IdCard, User } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import ResidentIDModal from '../pages/modal/residentIDModal';

const menuItems = [
  { label: 'Convites', icon: Building2, route: 'Convites' },
  { label: 'Início', icon: KeyRound, route: 'Início' },
  { label: 'Profile', icon: User, }, 
];


export default function Navbar({ activeMenu, loginData, memberData }) {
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
              color={isActive ? '#FFFFFF' : '#94A3B8'}
              size={isActive ? 19 : 18}
              strokeWidth={isActive ? 2.5 : 2}
            />
            <Text style={[styles.menuItemText, isActive && styles.activeMenuItemText]} numberOfLines={1}>
              {item.label}
            </Text>
            {item.hasSub && <ChevronDown color="#FFFFFF" size={14} style={{ marginLeft: 'auto' }} />}
          </TouchableOpacity>
        );
      })}
      <TouchableOpacity
        style={[styles.menuItem]}
        onPress={handleOpenID}
        activeOpacity={0.7}
      >

        <IdCard
          size={23}
          color="#FFF"
          strokeWidth={1.8}
        />

        <Text style={styles.activeMenuItemText}>
          ID
        </Text>

      </TouchableOpacity>
      <ResidentIDModal
              visible={idModalVisible}
              onClose={handleCloseID}
              resident={{
                name: memberData?.name,
                surname: memberData?.surname,
                doc_id: memberData?.doc_id,
                phone: memberData?.phone,
                email: memberData?.email,
                building_name: "buildingData?.name",
                apartment: "apartmentData?.number",
                profile_pic_url: memberData?.profile_pic_url,
              }}
              imageUri={memberData?.qrcode_url}
            />
    </View>
  );
}

const styles = StyleSheet.create({
  topNavbar: {
    height: 60,
    backgroundColor: '#051937',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },

  menuItem: {
    flexDirection: 'column',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderRadius: 8,
    gap: 5,
  },
  activeMenuItem: {
    backgroundColor: '#0284C7',
  },
  menuItemText: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '500',
    flex: 1,
  },
  activeMenuItemText: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
});