import { StyleSheet } from "react-native";
import { colors } from "./theme";

export default StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 36,
  },
  header: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
  },
  backButton: {
    width: 42,
    height: 42,
    alignItems: "flex-start",
    justifyContent: "center",
  },
  backText: {
    color: colors.text,
    fontSize: 34,
    lineHeight: 38,
  },
  headerTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "700",
  },
  headerSpacer: {
    width: 42,
  },
  summaryCard: {
    backgroundColor: colors.surfaceRaised,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 22,
    marginBottom: 16,
  },
  summaryLabel: {
    color: colors.muted,
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1,
  },
  summaryAmount: {
    color: colors.text,
    fontSize: 31,
    fontWeight: "700",
    marginTop: 11,
  },
  summaryCaption: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 5,
  },
  actionRow: {
    flexDirection: "row",
    marginBottom: 28,
  },
  actionButton: {
    flex: 1,
    minHeight: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.accent,
    marginRight: 6,
  },
  actionButtonText: {
    color: colors.accentText,
    fontSize: 13,
    fontWeight: "700",
  },
  actionButtonSecondary: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: 0,
    marginLeft: 6,
  },
  actionButtonSecondaryText: {
    color: colors.text,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 13,
  },
  assetList: {
    marginBottom: 16,
  },
  assetCard: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 17,
    padding: 15,
    marginBottom: 10,
  },
  assetTopRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  assetIdentity: {
    flexDirection: "row",
    alignItems: "center",
  },
  coinAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 11,
  },
  coinInitial: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  assetName: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
  },
  assetSymbol: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 4,
  },
  assetValue: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "600",
  },
  assetDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 13,
  },
  assetBottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  assetBalance: {
    color: colors.muted,
    fontSize: 12,
  },
  assetPrice: {
    color: colors.muted,
    fontSize: 11,
  },
  disclaimer: {
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 2,
  },
});
