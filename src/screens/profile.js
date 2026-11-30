import React from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { coins, formatAmount, formatCurrency, portfolioValue } from "../data/wallet";
import styles from "../styles/profile";

export default function ProfileScreen() {
  const navigation = useNavigation();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>‹</Text>
        </Pressable>
        <Text style={styles.headerTitle}>Portfólio</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>VALOR TOTAL ESTIMADO</Text>
        <Text style={styles.summaryAmount}>{formatCurrency(portfolioValue)}</Text>
        <Text style={styles.summaryCaption}>Saldo fictício em dólares americanos</Text>
      </View>

      <View style={styles.actionRow}>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate("Deposit")}
          style={styles.actionButton}
        >
          <Text style={styles.actionButtonText}>Receber cripto</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate("Withdraw")}
          style={[styles.actionButton, styles.actionButtonSecondary]}
        >
          <Text style={[styles.actionButtonText, styles.actionButtonSecondaryText]}>
            Enviar cripto
          </Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Meus ativos</Text>
      <View style={styles.assetList}>
        {coins.map((coin) => (
          <View key={coin.id} style={styles.assetCard}>
            <View style={styles.assetTopRow}>
              <View style={styles.assetIdentity}>
                <View style={[styles.coinAvatar, { backgroundColor: coin.color }]}>
                  <Text style={styles.coinInitial}>{coin.symbol.slice(0, 1)}</Text>
                </View>
                <View>
                  <Text style={styles.assetName}>{coin.name}</Text>
                  <Text style={styles.assetSymbol}>{coin.symbol}</Text>
                </View>
              </View>
              <Text style={styles.assetValue}>{formatCurrency(coin.balance * coin.price)}</Text>
            </View>
            <View style={styles.assetDivider} />
            <View style={styles.assetBottomRow}>
              <Text style={styles.assetBalance}>
                {formatAmount(coin.balance)} {coin.symbol}
              </Text>
              <Text style={styles.assetPrice}>
                {formatCurrency(coin.price)} por {coin.symbol}
              </Text>
            </View>
          </View>
        ))}
      </View>
      <Text style={styles.disclaimer}>
        Ativos, saldos e cotações são exemplos para demonstração; não representam uma carteira real.
      </Text>
    </ScrollView>
  );
}
