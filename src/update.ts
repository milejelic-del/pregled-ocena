/**
 * Provera nove verzije: APK se objavljuje na GitHub-u kao izdanje „latest“, uz mali fajl version.json.
 * Ažuriranje se preuzima u pregledaču i instalira preko postojeće aplikacije (podaci ostaju).
 */
import { useEffect, useState } from 'react';
import { Linking, Platform } from 'react-native';
import app from '../app.json';

const BASE = 'https://github.com/milejelic-del/pregled-ocena/releases/download/latest/';
export const APK_URL = `${BASE}pregled-ocena.apk`;
export const CURRENT_CODE: number = app.expo.android.versionCode;

export interface UpdateInfo {
  version: string;
  versionCode: number;
}

let cached: UpdateInfo | null = null;
let checkedAt = 0;
let dismissed = false;
const listeners = new Set<() => void>();

/** Vraća novu verziju ako postoji (null = aplikacija je ažurna). Baca grešku ako provera ne uspe. */
export async function checkForUpdate(force = false): Promise<UpdateInfo | null> {
  if (!force && checkedAt && Date.now() - checkedAt < 6 * 3600_000) return cached;
  const r = await fetch(`${BASE}version.json?t=${Date.now()}`, { headers: { 'Cache-Control': 'no-cache' } });
  if (r.status !== 200) throw new Error(`status ${r.status}`);
  const j = (await r.json()) as Partial<UpdateInfo>;
  checkedAt = Date.now();
  cached = typeof j.versionCode === 'number' && j.versionCode > CURRENT_CODE ? { version: String(j.version ?? ''), versionCode: j.versionCode } : null;
  listeners.forEach((l) => l());
  return cached;
}

export function openDownload() {
  Linking.openURL(APK_URL).catch(() => 0);
}

/** Stanje za baner: nova verzija (ako postoji i nije odložena), automatska provera pri pokretanju. */
export function useUpdate() {
  const [, tick] = useState(0);
  useEffect(() => {
    const l = () => tick((n) => n + 1);
    listeners.add(l);
    if (Platform.OS === 'android') checkForUpdate().catch(() => 0);
    return () => void listeners.delete(l);
  }, []);
  return {
    update: dismissed ? null : cached,
    dismiss: () => {
      dismissed = true;
      listeners.forEach((l) => l());
    },
  };
}
