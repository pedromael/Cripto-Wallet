import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import NoticeModal from "../components/NoticeModal";
import { coins, formatAmount } from "../data/wallet";
import styles from "../styles/transaction";

export default function WithdrawScreen() {
  const navigation = useNavigation();
  const [selectedCrypto, setSelectedCrypto] = useState(coins[0].symbol);
  const [walletAddress, setWalletAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [notice, setNotice] = useState(null);
  const selectedCoin = coins.find((coin) => coin.symbol === selectedCrypto);

  const handleWithdraw = () => {
    const parsedAmount = Number(amount.trim().replace(",", "."));
    if (!walletAddress.trim() || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      setNotice({
        title: "Confira os dados",
        message: "Informe um endereço e um valor maior que zero.",
      });
      return;
    }
    if (parsedAmount > selectedCoin.balance) {
      setNotice({
        title: "Saldo insuficiente",
        message: `O saldo de demonstração disponível é ${formatAmount(selectedCoin.balance)} ${selectedCoin.symbol}.`,
      });
      return;
    }

    setNotice({
      title: "Simulação concluída",
      message: `Nenhuma transação foi enviada. O envio de ${formatAmount(parsedAmount)} ${
        selectedCoin.symbol
      } para ${walletAddress.trim()} é apenas uma demonstração.`,
    });
  };

  return (
    <>
      <KeyboardAvoidingView
        style={styles.keyboardScreen}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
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
            <Text style={styles.headerTitle}>Enviar cripto</Text>
            <View style={styles.headerSpacer} />
          </View>

          <Text style={styles.intro}>
            Preencha os dados para visualizar uma simulação de envio.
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

          <Text style={styles.fieldLabel}>ENDEREÇO DE DESTINO</Text>
          <TextInput
            accessibilityLabel="Endereço de destino"
            autoCapitalize="none"
            autoCorrect={false}
            maxLength={120}
            onChangeText={setWalletAddress}
            placeholder="Cole o endereço da carteira"
            placeholderTextColor="#718097"
            style={styles.input}
            value={walletAddress}
          />
          <Text style={styles.inputHint}>
            O formato do endereço não é validado neste protótipo.
          </Text>

          <View style={styles.amountHeader}>
            <Text style={styles.fieldLabel}>VALOR</Text>
            <Text style={styles.availableText}>
              Disponível: {formatAmount(selectedCoin.balance)} {selectedCoin.symbol}
            </Text>
          </View>
          <View style={styles.amountInputContainer}>
            <TextInput
              accessibilityLabel={`Valor em ${selectedCoin.symbol}`}
              keyboardType="decimal-pad"
              onChangeText={(value) => setAmount(value.replace(/[^0-9.,]/g, ""))}
              placeholder="0.00"
              placeholderTextColor="#718097"
              style={styles.amountInput}
              value={amount}
            />
            <Text style={styles.amountSymbol}>{selectedCoin.symbol}</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            onPress={() => setAmount(String(selectedCoin.balance))}
            style={styles.maxButton}
            hitSlop={8}
          >
            <Text style={styles.maxButtonText}>Usar saldo disponível</Text>
          </Pressable>

          <View style={styles.warningCard}>
            <Text style={styles.warningTitle}>Envio apenas demonstrativo</Text>
            <Text style={styles.warningText}>
              Nenhum ativo será transferido. Este app não se conecta a uma blockchain.
            </Text>
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={handleWithdraw}
            style={styles.primaryButton}
          >
            <Text style={styles.primaryButtonText}>Simular envio</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
      <NoticeModal
        visible={Boolean(notice)}
        title={notice?.title || ""}
        message={notice?.message || ""}
        onClose={() => setNotice(null)}
      />
    </>
  );
}
