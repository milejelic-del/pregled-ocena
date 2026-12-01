import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { cardStyle, useTheme } from './theme';
import { checkForUpdate, openDownload, useUpdate } from './update';
import { APP_VERSION } from './version';

/** Obaveštenje na vrhu ekrana kada je objavljena nova verzija aplikacije. */
export default function UpdateBanner() {
  const C = useTheme();
  const { update, dismiss } = useUpdate();
  if (!update) return null;
  return (
    <View style={[cardStyle(C), { borderWidth: 1, borderColor: C.primary }]}>
      <Text style={{ color: C.text, fontWeight: '700', fontSize: 15 }}>🆕 Nova verzija {update.version}</Text>
      <Text style={{ color: C.muted, fontSize: 13, marginTop: 4 }}>
        Imate {APP_VERSION}. Dodirnite „Preuzmi“, pa otvorite preuzeti fajl i izaberite Instaliraj. Prijava i podešavanja ostaju.
      </Text>
      <View style={{ flexDirection: 'row', gap: 10, marginTop: 10 }}>
        <Pressable onPress={openDownload} style={{ flex: 1, backgroundColor: C.primary, borderRadius: 10, padding: 10, alignItems: 'center' }}>
          <Text style={{ color: C.onPrimary, fontWeight: '700' }}>⬇ Preuzmi</Text>
        </Pressable>
        <Pressable onPress={dismiss} style={{ borderWidth: 1, borderColor: C.line, borderRadius: 10, padding: 10, paddingHorizontal: 16, alignItems: 'center', backgroundColor: C.card }}>
          <Text style={{ color: C.text }}>Kasnije</Text>
        </Pressable>
      </View>
    </View>
  );
}

/** Ručna provera, za podnožje ekrana. */
export function UpdateCheckLink() {
  const C = useTheme();
  const [msg, setMsg] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState(false);
  const run = async () => {
    setBusy(true);
    setMsg(null);
    try {
      const u = await checkForUpdate(true);
      setMsg(u ? `Dostupna je verzija ${u.version}, vidi obaveštenje na vrhu ekrana.` : `Imate najnoviju verziju (${APP_VERSION}).`);
    } catch {
      setMsg('Provera nije uspela. Proverite internet vezu.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <View style={{ alignItems: 'center', marginTop: 8 }}>
      <Pressable onPress={run} disabled={busy} style={{ padding: 6 }}>
        <Text style={{ color: C.primary, fontSize: 13 }}>{busy ? 'Proveravam…' : '🔄 Proveri ima li nove verzije'}</Text>
      </Pressable>
      {msg ? <Text style={{ color: C.muted, fontSize: 12, textAlign: 'center' }}>{msg}</Text> : null}
    </View>
  );
}
