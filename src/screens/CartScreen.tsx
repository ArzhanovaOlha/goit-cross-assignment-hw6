import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FONT_SIZE, FONT_WEIGHT } from '../constants/typography';
import CustomButton from '../components/CustomButton';
import { useTheme, type ThemeColors } from '../context/ThemeContext';
import { useAppDispatch, useAppSelector } from '../store/store';
import { removeItem, updateQuantity } from '../store/cartSlice';

export default function CartScreen() {
  const { colors, theme } = useTheme();
  const styles = makeStyles(colors);

  // Read cart items from Redux store
  const cart = useAppSelector(state => state.cart);
  const dispatch = useAppDispatch();

  // Total price across all items
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleDecrement = (cartItemId: string, currentQty: number) => {
    if (currentQty <= 1) {
      // Remove the item entirely instead of setting quantity to 0
      dispatch(removeItem(cartItemId));
    } else {
      dispatch(updateQuantity({ cartItemId, quantity: currentQty - 1 }));
    }
  };

  const handleIncrement = (cartItemId: string, currentQty: number) => {
    dispatch(updateQuantity({ cartItemId, quantity: currentQty + 1 }));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle={theme === 'dark' ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />

      <Text style={styles.screenTitle}>My Cart</Text>

      {cart.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>☕</Text>
          <Text style={styles.emptyText}>Your cart is empty</Text>
        </View>
      ) : (
        <>
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}>

            {cart.map(item => (
              <View key={item.cartItemId} style={styles.cartItem}>
                <Image source={{ uri: item.imageUrl }} style={styles.itemImage} />

                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemMeta}>{item.type} · {item.size}</Text>
                  <Text style={styles.itemPrice}>$ {(item.price * item.quantity).toFixed(2)}</Text>
                </View>

                <View style={styles.rightColumn}>
                  {/* Explicit remove button — dispatches removeItem */}
                  <TouchableOpacity
                    style={styles.removeBtn}
                    onPress={() => dispatch(removeItem(item.cartItemId))}
                    activeOpacity={0.7}>
                    <Text style={styles.removeBtnText}>✕</Text>
                  </TouchableOpacity>

                  {/* Quantity controls — dispatches updateQuantity / removeItem */}
                  <View style={styles.qtyControl}>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => handleDecrement(item.cartItemId, item.quantity)}
                      activeOpacity={0.8}>
                      <Text style={styles.qtyBtnText}>−</Text>
                    </TouchableOpacity>
                    <Text style={styles.qtyValue}>{item.quantity}</Text>
                    <TouchableOpacity
                      style={[styles.qtyBtn, styles.qtyBtnAdd]}
                      onPress={() => handleIncrement(item.cartItemId, item.quantity)}
                      activeOpacity={0.8}>
                      <Text style={[styles.qtyBtnText, styles.qtyBtnAddText]}>+</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>

          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total Payment</Text>
              <Text style={styles.totalValue}>$ {total.toFixed(2)}</Text>
            </View>
            <CustomButton title="Order Now" icon="✓" onPress={() => {}} />
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

function makeStyles(colors: ThemeColors) {
  return StyleSheet.create({
    safeArea:      { flex: 1, backgroundColor: colors.background },
    screenTitle: {
      color: colors.textWhite,
      fontSize: FONT_SIZE.xl,
      fontWeight: FONT_WEIGHT.bold,
      paddingHorizontal: 24,
      paddingTop: 16,
      paddingBottom: 8,
    },
    scroll:        { flex: 1 },
    scrollContent: { padding: 24, gap: 16, paddingBottom: 100 },
    cartItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: 12,
      gap: 12,
      marginBottom: 16,
    },
    itemImage:   { width: 72, height: 72, borderRadius: 12 },
    itemInfo:    { flex: 1, gap: 4 },
    itemName: {
      color: colors.textWhite,
      fontSize: FONT_SIZE.md,
      fontWeight: FONT_WEIGHT.semiBold,
    },
    itemMeta:  { color: colors.textSecondary, fontSize: FONT_SIZE.xs },
    itemPrice: {
      color: colors.primary,
      fontSize: FONT_SIZE.md,
      fontWeight: FONT_WEIGHT.bold,
      marginTop: 4,
    },
    rightColumn: { alignItems: 'center', gap: 8 },
    removeBtn: {
      width: 24, height: 24,
      alignItems: 'center', justifyContent: 'center',
    },
    removeBtnText: {
      color: colors.textSecondary,
      fontSize: FONT_SIZE.sm,
      fontWeight: FONT_WEIGHT.medium,
    },
    qtyControl:   { flexDirection: 'row', alignItems: 'center', gap: 8 },
    qtyBtn: {
      width: 28, height: 28, borderRadius: 8,
      borderWidth: 1, borderColor: colors.border,
      alignItems: 'center', justifyContent: 'center',
    },
    qtyBtnAdd:     { backgroundColor: colors.primary, borderColor: colors.primary },
    qtyBtnText: {
      color: colors.textSecondary,
      fontSize: FONT_SIZE.lg,
      lineHeight: 22,
      fontWeight: FONT_WEIGHT.bold,
    },
    qtyBtnAddText: { color: '#FFFFFF' },
    qtyValue: {
      color: colors.textWhite,
      fontSize: FONT_SIZE.md,
      fontWeight: FONT_WEIGHT.semiBold,
      minWidth: 20,
      textAlign: 'center',
    },
    empty:         { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
    emptyIcon:     { fontSize: 48 },
    emptyText:     { color: colors.textSecondary, fontSize: FONT_SIZE.md },
    footer: {
      padding: 24, paddingTop: 16, gap: 16,
      backgroundColor: colors.background,
      borderTopWidth: 1, borderTopColor: colors.border,
    },
    totalRow:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    totalLabel:  { color: colors.textSecondary, fontSize: FONT_SIZE.md },
    totalValue: {
      color: colors.textWhite,
      fontSize: FONT_SIZE.xl,
      fontWeight: FONT_WEIGHT.bold,
    },
  });
}
