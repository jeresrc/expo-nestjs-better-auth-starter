import { createAuthClient } from "better-auth/react";
import { expoClient } from "@better-auth/expo/client";
import * as SecureStore from "expo-secure-store";

import Constants from "expo-constants";

const api =
  "http://" + Constants.expoConfig?.hostUri?.split(':').shift()?.concat(':3000') ??
  'yourapi.com'

export const authClient = createAuthClient({
  baseURL: api,
  disableDefaultFetchPlugins: true,
  plugins: [
    expoClient({
      scheme: "better-auth",
      storage: SecureStore,
    }),
  ],
});
