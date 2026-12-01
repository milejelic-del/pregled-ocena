import React from 'react';
import { Linking, Pressable, Text } from 'react-native';
import { useTheme } from './theme';

export const KOFI_URL = 'https://ko-fi.com/milejelic';

/** Nenametljivo dugme za podršku autoru: otvara Ko-fi stranicu u pregledaču telefona. */
export default function SupportLink() {
  const C = useTheme();
  return (
    <Pressable
      onPress={() => Linking.openURL(KOFI_URL).catch(() => 0)}
      accessibilityRole="link"
      accessibilityLabel="Časti me kafom, otvara Ko-fi stranicu autora"
      style={({ pressed }) => ({
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 14,
        paddingHorizontal: 14,
        paddingVertical: 7,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: C.line,
        backgroundColor: pressed ? C.subtle : C.card,
      })}
    >
      <Text style={{ color: C.text, fontSize: 13 }}>☕ Časti me kafom</Text>
      <Text style={{ color: C.muted, fontSize: 11, marginLeft: 6 }}>Ko-fi</Text>
    </Pressable>
  );
}
