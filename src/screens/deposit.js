import React, { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import NoticeModal from "../components/NoticeModal";
import { coins } from "../data/wallet";
import styles from "../styles/transaction";

export default function DepositScreen() {
  const navigation = useNavigation();
  const [selectedCrypto, setSelectedCrypto] = useState(coins[0].symbol);
  const [noticeVisible, setNoticeVisible] = useState(false);
  const selectedCoin = coins.find((coin) => coin.symbol === selectedCrypto);

  return (
    <>
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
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
          <Text style={styles.headerTitle}>Receber cripto</Text>
          <View style={styles.headerSpacer} />
        </View>

        <Text style={styles.intro}>
          Escolha um ativo para ver um endereço de carteira de exemplo.
        </Text>

        <Text style={styles.fieldLabel}>ATIVO</Text>
        <View style={styles.cryptoSelector}>
          {coins.map((coin) => (
            <Pressable
              key={coin.id}
              accessibilityRole="button"
              accessibilityState={{ selected: selectedCrypto === coin.symbol }}
              style={[
                styles.cryptoButton,
                selectedCrypto === coin.symbol && styles.cryptoButtonSelected,
              ]}
              onPress={() => setSelectedCrypto(coin.symbol)}
            >
              <Text
                style={[
                  styles.cryptoButtonText,
                  selectedCrypto === coin.symbol && styles.cryptoButtonTextSelected,
                ]}
              >
                {coin.symbol}
              </Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.addressCard}>
          <Text style={styles.addressLabel}>
            ENDEREÇO DE DEMONSTRAÇÃO · {selectedCoin.symbol}
          </Text>
          <Text selectable style={styles.addressValue}>
            {selectedCoin.address}
          </Text>
          <Text style={styles.addressHint}>Toque e segure para selecionar o texto.</Text>
        </View>

        <View style={styles.warningCard}>
          <Text style={styles.warningTitle}>Não envie ativos para este endereço</Text>
          <Text style={styles.warningText}>
            Este protótipo não controla carteiras nem detecta depósitos. O endereço acima é inválido
            para transferências reais.
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => setNoticeVisible(true)}
          style={styles.primaryButton}
        >
          <Text style={styles.primaryButtonText}>Entendi</Text>
        </Pressable>
      </ScrollView>
      <NoticeModal
        visible={noticeVisible}
        title="Modo de demonstração"
        message="Nenhum depósito foi iniciado. Este endereço é fictício e não deve receber criptomoedas."
        onClose={() => setNoticeVisible(false)}
      />
    </>
  );
}
