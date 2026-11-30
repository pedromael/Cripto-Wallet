import React, { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { coins, formatAmount, formatCurrency, portfolioValue } from "../data/wallet";
import styles from "../styles/home";

export default function HomeScreen() {
  const navigation = useNavigation();
  const [balanceVisible, setBalanceVisible] = useState(true);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.eyebrow}>CRIPTO WALLET</Text>
          <Text style={styles.greeting}>Sua carteira</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Abrir meu portfólio"
          onPress={() => navigation.navigate("Profile")}
          style={styles.profileButton}
        >
          <Text style={styles.profileInitial}>P</Text>
        </Pressable>
      </View>

      <View style={styles.balanceCard}>
        <View style={styles.balanceHeader}>
          <Text style={styles.balanceLabel}>PATRIMÔNIO ESTIMADO</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={balanceVisible ? "Ocultar saldo" : "Mostrar saldo"}
            onPress={() => setBalanceVisible((visible) => !visible)}
            hitSlop={10}
          >
            <Text style={styles.visibilityButton}>{balanceVisible ? "Ocultar" : "Mostrar"}</Text>
          </Pressable>
        </View>
        <Text style={styles.balanceAmount}>
          {balanceVisible ? formatCurrency(portfolioValue) : "••••••"}
        </Text>
        <Text style={styles.demoCaption}>Valores ilustrativos · USD</Text>
        <View style={styles.cardAccent} />
      </View>

      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate("Deposit")}
          style={styles.primaryAction}
        >
          <Text style={styles.primaryActionText}>Receber</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate("Withdraw")}
          style={styles.secondaryAction}
        >
          <Text style={styles.secondaryActionText}>Enviar</Text>
        </Pressable>
      </View>

      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Seus ativos</Text>
          <Text style={styles.sectionSubtitle}>Cotações de demonstração</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => navigation.navigate("Profile")}
          hitSlop={8}
        >
          <Text style={styles.linkText}>Ver todos</Text>
        </Pressable>
      </View>

      <View style={styles.assetList}>
        {coins.slice(0, 3).map((coin) => (
          <View key={coin.id} style={styles.assetRow}>
            <View style={[styles.coinAvatar, { backgroundColor: coin.color }]}>
              <Text style={styles.coinInitial}>{coin.symbol.slice(0, 1)}</Text>
            </View>
            <View style={styles.assetDetails}>
              <Text style={styles.assetName}>{coin.name}</Text>
              <Text style={styles.assetBalance}>
                {formatAmount(coin.balance)} {coin.symbol}
              </Text>
            </View>
            <View style={styles.assetValue}>
              <Text style={styles.assetAmount}>
                {formatCurrency(coin.balance * coin.price)}
              </Text>
              <Text style={styles.assetSymbol}>{coin.symbol}</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.notice}>
        <Text style={styles.noticeTitle}>Carteira de demonstração</Text>
        <Text style={styles.noticeText}>
          Saldos e preços são fictícios. Este app não conecta a uma blockchain nem movimenta
          criptomoedas.
        </Text>
      </View>
    </ScrollView>
  );
}
