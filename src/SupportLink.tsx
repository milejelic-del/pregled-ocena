import React from 'react';
import { Linking, Pressable, Text } from 'react-native';
import { useTheme } from './theme';

export const KOFI_URL = 'https://ko-fi.com/milejelic';

/** Nenametljivo dugme za podršku autoru: otvara Ko-fi stranicu u pregledaču telefona. */
export default function SupportLink({ compact = false }: { compact?: boolean }) {
  const C = useTheme();
  return (
    <Pressable
      onPress={() => Linking.openURL(KOFI_URL).catch(() => 0)}
      accessibilityRole="link"
      accessibilityLabel="Časti me kafom, otvara Ko-fi stranicu autora"
      style={({ pressed }) => ({
        alignSelf: 'center',
        flexShrink: 1,
        minWidth: 0,
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: compact ? 0 : 14,
        paddingHorizontal: compact ? 7 : 14,
        paddingVertical: compact ? 4 : 7,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: C.line,
        backgroundColor: pressed ? C.subtle : C.card,
      })}
    >
      <Text style={{ color: C.text, fontSize: compact ? 11 : 13, flexShrink: 1 }} numberOfLines={1}>
        ☕ Časti me kafom
      </Text>
      {compact ? null : <Text style={{ color: C.muted, fontSize: 11, marginLeft: 6 }}>Ko-fi</Text>}
    </Pressable>
  );
}
