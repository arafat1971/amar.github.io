import Purchases from 'react-native-purchases';

export async function initRevenueCat(apiKey: string) {
  try {
    await Purchases.setDebugLogsEnabled(true);
    await Purchases.configure({ apiKey });
  } catch (e) {
    // ignore in dev
  }
}

export async function getOfferings() {
  try {
    const offerings = await Purchases.getOfferings();
    return offerings;
  } catch (e) {
    return null;
  }
}

