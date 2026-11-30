import React from "react";
import { Modal, Pressable, Text, View } from "react-native";
import styles from "../styles/transaction";

export default function NoticeModal({ visible, title, message, onClose }) {
  return (
    <Modal
      animationType="fade"
      onRequestClose={onClose}
      transparent
      visible={visible}
    >
      <View style={styles.modalOverlay}>
        <View
          accessibilityViewIsModal
          style={styles.modalCard}
        >
          <Text accessibilityRole="header" style={styles.modalTitle}>
            {title}
          </Text>
          <Text style={styles.modalMessage}>{message}</Text>
          <Pressable
            accessibilityRole="button"
            onPress={onClose}
            style={styles.modalButton}
          >
            <Text style={styles.modalButtonText}>OK</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
